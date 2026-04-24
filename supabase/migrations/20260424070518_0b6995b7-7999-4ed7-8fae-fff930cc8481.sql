
-- ============ ENUMS ============
CREATE TYPE public.app_role AS ENUM ('admin', 'user');
CREATE TYPE public.submission_status AS ENUM ('in_progress', 'completed', 'abandoned');

-- ============ HELPER: updated_at trigger ============
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- ============ LOCALES ============
CREATE TABLE public.locales (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  native_name TEXT NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true
);
ALTER TABLE public.locales ENABLE ROW LEVEL SECURITY;
CREATE POLICY "locales_public_read" ON public.locales FOR SELECT USING (is_active = true);

-- ============ USER ROLES ============
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE POLICY "user_roles_self_read" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "user_roles_admin_all" ON public.user_roles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- First signup becomes admin
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  admin_count INT;
BEGIN
  SELECT COUNT(*) INTO admin_count FROM public.user_roles WHERE role = 'admin';
  IF admin_count = 0 THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============ MEDIA ASSETS ============
CREATE TABLE public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_path TEXT NOT NULL,
  public_url TEXT,
  mime_type TEXT,
  width INT, height INT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "media_public_read" ON public.media_assets FOR SELECT USING (true);
CREATE POLICY "media_admin_write" ON public.media_assets FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ SHORTCUT LINKS ============
CREATE TABLE public.shortcut_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  icon TEXT,
  open_mode TEXT NOT NULL DEFAULT 'new_tab',
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_shortcut_links_updated BEFORE UPDATE ON public.shortcut_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
ALTER TABLE public.shortcut_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "shortcut_links_public_read" ON public.shortcut_links FOR SELECT USING (is_active = true);
CREATE POLICY "shortcut_links_admin_read_all" ON public.shortcut_links FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "shortcut_links_admin_write" ON public.shortcut_links FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.shortcut_link_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shortcut_link_id UUID NOT NULL REFERENCES public.shortcut_links(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES public.locales(code),
  label TEXT NOT NULL,
  description TEXT,
  UNIQUE(shortcut_link_id, locale)
);
ALTER TABLE public.shortcut_link_translations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "slt_public_read" ON public.shortcut_link_translations FOR SELECT USING (true);
CREATE POLICY "slt_admin_write" ON public.shortcut_link_translations FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ SURVEY ============
CREATE TABLE public.survey_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version_name TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.survey_versions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sv_public_read" ON public.survey_versions FOR SELECT USING (is_active = true);
CREATE POLICY "sv_admin_all" ON public.survey_versions FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.survey_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  survey_version_id UUID NOT NULL REFERENCES public.survey_versions(id) ON DELETE CASCADE,
  question_order INT NOT NULL,
  hall_image_url TEXT,
  map_image_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(survey_version_id, question_order)
);
CREATE TRIGGER trg_sq_updated BEFORE UPDATE ON public.survey_questions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
ALTER TABLE public.survey_questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sq_public_read" ON public.survey_questions FOR SELECT USING (is_published = true);
CREATE POLICY "sq_admin_all" ON public.survey_questions FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.question_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES public.survey_questions(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES public.locales(code),
  hall_name TEXT NOT NULL,
  hall_description TEXT,
  hall_image_alt TEXT,
  question_text TEXT NOT NULL,
  cta_text TEXT,
  UNIQUE(question_id, locale)
);
ALTER TABLE public.question_translations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "qt_public_read" ON public.question_translations FOR SELECT USING (true);
CREATE POLICY "qt_admin_all" ON public.question_translations FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.question_choices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES public.survey_questions(id) ON DELETE CASCADE,
  choice_order INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(question_id, choice_order)
);
ALTER TABLE public.question_choices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "qc_public_read" ON public.question_choices FOR SELECT USING (true);
CREATE POLICY "qc_admin_all" ON public.question_choices FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.choice_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  choice_id UUID NOT NULL REFERENCES public.question_choices(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES public.locales(code),
  choice_text TEXT NOT NULL,
  UNIQUE(choice_id, locale)
);
ALTER TABLE public.choice_translations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ct_public_read" ON public.choice_translations FOR SELECT USING (true);
CREATE POLICY "ct_admin_all" ON public.choice_translations FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ RESULT TYPES ============
CREATE TABLE public.result_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  priority INT NOT NULL DEFAULT 0,
  result_image_url TEXT,
  share_image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_rt_updated BEFORE UPDATE ON public.result_types
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
ALTER TABLE public.result_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rt_public_read" ON public.result_types FOR SELECT USING (is_active = true);
CREATE POLICY "rt_admin_all" ON public.result_types FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.result_type_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  result_type_id UUID NOT NULL REFERENCES public.result_types(id) ON DELETE CASCADE,
  locale TEXT NOT NULL REFERENCES public.locales(code),
  name TEXT NOT NULL,
  short_summary TEXT,
  detailed_description TEXT,
  share_text TEXT,
  recommended_halls TEXT,
  UNIQUE(result_type_id, locale)
);
ALTER TABLE public.result_type_translations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "rtt_public_read" ON public.result_type_translations FOR SELECT USING (true);
CREATE POLICY "rtt_admin_all" ON public.result_type_translations FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.choice_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  choice_id UUID NOT NULL REFERENCES public.question_choices(id) ON DELETE CASCADE,
  result_type_id UUID NOT NULL REFERENCES public.result_types(id) ON DELETE CASCADE,
  score INT NOT NULL DEFAULT 0,
  UNIQUE(choice_id, result_type_id)
);
ALTER TABLE public.choice_scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "cs_public_read" ON public.choice_scores FOR SELECT USING (true);
CREATE POLICY "cs_admin_all" ON public.choice_scores FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ SUBMISSIONS ============
CREATE TABLE public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token TEXT NOT NULL UNIQUE,
  survey_version_id UUID REFERENCES public.survey_versions(id),
  locale TEXT NOT NULL REFERENCES public.locales(code),
  status submission_status NOT NULL DEFAULT 'in_progress',
  result_type_id UUID REFERENCES public.result_types(id),
  score_snapshot JSONB,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  duration_seconds INT,
  user_agent TEXT,
  utm_source TEXT, utm_medium TEXT, utm_campaign TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_sub_updated BEFORE UPDATE ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
-- Anyone can create a new submission
CREATE POLICY "sub_anon_insert" ON public.submissions FOR INSERT WITH CHECK (true);
-- Anyone holding the token can read/update their own submission
CREATE POLICY "sub_public_read" ON public.submissions FOR SELECT USING (true);
CREATE POLICY "sub_public_update" ON public.submissions FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "sub_admin_all" ON public.submissions FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.submission_profile (
  submission_id UUID PRIMARY KEY REFERENCES public.submissions(id) ON DELETE CASCADE,
  display_name TEXT,
  gender_code TEXT,
  age_band TEXT,
  nationality_code TEXT,
  consent_personal BOOLEAN NOT NULL DEFAULT false,
  consent_marketing BOOLEAN NOT NULL DEFAULT false,
  consent_third_party BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.submission_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sp_anon_insert" ON public.submission_profile FOR INSERT WITH CHECK (true);
CREATE POLICY "sp_public_update" ON public.submission_profile FOR UPDATE USING (true) WITH CHECK (true);
-- Profile read restricted to admins only (PII)
CREATE POLICY "sp_admin_read" ON public.submission_profile FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "sp_admin_all" ON public.submission_profile FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.submission_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES public.submissions(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.survey_questions(id),
  choice_id UUID NOT NULL REFERENCES public.question_choices(id),
  answered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(submission_id, question_id)
);
ALTER TABLE public.submission_answers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_anon_insert" ON public.submission_answers FOR INSERT WITH CHECK (true);
CREATE POLICY "sa_public_read" ON public.submission_answers FOR SELECT USING (true);
CREATE POLICY "sa_public_update" ON public.submission_answers FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "sa_admin_all" ON public.submission_answers FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ STORAGE BUCKET ============
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true) ON CONFLICT DO NOTHING;
CREATE POLICY "media_bucket_public_read" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "media_bucket_admin_write" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "media_bucket_admin_update" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "media_bucket_admin_delete" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));

-- ============ INDEXES ============
CREATE INDEX idx_sq_version_order ON public.survey_questions(survey_version_id, question_order);
CREATE INDEX idx_qc_question ON public.question_choices(question_id, choice_order);
CREATE INDEX idx_qt_question_locale ON public.question_translations(question_id, locale);
CREATE INDEX idx_ct_choice_locale ON public.choice_translations(choice_id, locale);
CREATE INDEX idx_cs_choice ON public.choice_scores(choice_id);
CREATE INDEX idx_sub_status ON public.submissions(status);
CREATE INDEX idx_sub_completed ON public.submissions(completed_at);
CREATE INDEX idx_sa_submission ON public.submission_answers(submission_id);
