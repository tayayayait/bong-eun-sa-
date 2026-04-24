-- Phase 1 follow-up: runtime changes that depend on the expanded app_role enum

-- Migrate existing legacy admin role to the new top-level role.
UPDATE public.user_roles
SET role = 'super_admin'
WHERE role = 'admin';

-- ============ ROLE HELPERS ============
CREATE OR REPLACE FUNCTION public.has_any_role(_user_id UUID, _roles public.app_role[])
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = ANY(_roles)
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_role(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_any_role(
    _user_id,
    ARRAY['super_admin', 'content_manager', 'analyst', 'admin']::public.app_role[]
  );
$$;

CREATE OR REPLACE FUNCTION public.can_write_admin_content(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.has_any_role(
    _user_id,
    ARRAY['super_admin', 'content_manager', 'admin']::public.app_role[]
  );
$$;

-- First signup becomes super_admin.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  admin_count INT;
BEGIN
  SELECT COUNT(*)
    INTO admin_count
  FROM public.user_roles
  WHERE role IN ('super_admin', 'admin');

  IF admin_count = 0 THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'super_admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'user');
  END IF;

  RETURN NEW;
END;
$$;

-- ============ RLS POLICY UPGRADE ============
-- user_roles
DROP POLICY IF EXISTS "user_roles_self_read" ON public.user_roles;
DROP POLICY IF EXISTS "user_roles_admin_all" ON public.user_roles;

CREATE POLICY "user_roles_self_read"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR public.is_admin_role(auth.uid()));

CREATE POLICY "user_roles_admin_all"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'super_admin'))
WITH CHECK (public.has_role(auth.uid(), 'super_admin'));

-- media assets
DROP POLICY IF EXISTS "media_admin_write" ON public.media_assets;

CREATE POLICY "media_admin_write"
ON public.media_assets
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- shortcut links
DROP POLICY IF EXISTS "shortcut_links_admin_read_all" ON public.shortcut_links;
DROP POLICY IF EXISTS "shortcut_links_admin_write" ON public.shortcut_links;

CREATE POLICY "shortcut_links_admin_read_all"
ON public.shortcut_links
FOR SELECT
TO authenticated
USING (public.is_admin_role(auth.uid()));

CREATE POLICY "shortcut_links_admin_write"
ON public.shortcut_links
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- shortcut link translations
DROP POLICY IF EXISTS "slt_admin_write" ON public.shortcut_link_translations;

CREATE POLICY "slt_admin_write"
ON public.shortcut_link_translations
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- survey versions
DROP POLICY IF EXISTS "sv_admin_all" ON public.survey_versions;

CREATE POLICY "sv_admin_all"
ON public.survey_versions
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- survey questions
DROP POLICY IF EXISTS "sq_admin_all" ON public.survey_questions;

CREATE POLICY "sq_admin_all"
ON public.survey_questions
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- question translations
DROP POLICY IF EXISTS "qt_admin_all" ON public.question_translations;

CREATE POLICY "qt_admin_all"
ON public.question_translations
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- question choices
DROP POLICY IF EXISTS "qc_admin_all" ON public.question_choices;

CREATE POLICY "qc_admin_all"
ON public.question_choices
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- choice translations
DROP POLICY IF EXISTS "ct_admin_all" ON public.choice_translations;

CREATE POLICY "ct_admin_all"
ON public.choice_translations
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- result types
DROP POLICY IF EXISTS "rt_admin_all" ON public.result_types;

CREATE POLICY "rt_admin_all"
ON public.result_types
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- result type translations
DROP POLICY IF EXISTS "rtt_admin_all" ON public.result_type_translations;

CREATE POLICY "rtt_admin_all"
ON public.result_type_translations
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- choice scores
DROP POLICY IF EXISTS "cs_admin_all" ON public.choice_scores;

CREATE POLICY "cs_admin_all"
ON public.choice_scores
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- submissions
DROP POLICY IF EXISTS "sub_admin_all" ON public.submissions;
DROP POLICY IF EXISTS "sub_admin_read_all" ON public.submissions;
DROP POLICY IF EXISTS "sub_admin_write_all" ON public.submissions;

CREATE POLICY "sub_admin_read_all"
ON public.submissions
FOR SELECT
TO authenticated
USING (public.is_admin_role(auth.uid()));

CREATE POLICY "sub_admin_write_all"
ON public.submissions
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- submission profile
DROP POLICY IF EXISTS "sp_public_update" ON public.submission_profile;
DROP POLICY IF EXISTS "sp_admin_read" ON public.submission_profile;
DROP POLICY IF EXISTS "sp_admin_all" ON public.submission_profile;

CREATE POLICY "sp_admin_read"
ON public.submission_profile
FOR SELECT
TO authenticated
USING (public.is_admin_role(auth.uid()));

CREATE POLICY "sp_admin_all"
ON public.submission_profile
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- submission answers
DROP POLICY IF EXISTS "sa_admin_all" ON public.submission_answers;
DROP POLICY IF EXISTS "sa_admin_read_all" ON public.submission_answers;
DROP POLICY IF EXISTS "sa_admin_write_all" ON public.submission_answers;

CREATE POLICY "sa_admin_read_all"
ON public.submission_answers
FOR SELECT
TO authenticated
USING (public.is_admin_role(auth.uid()));

CREATE POLICY "sa_admin_write_all"
ON public.submission_answers
FOR ALL
TO authenticated
USING (public.can_write_admin_content(auth.uid()))
WITH CHECK (public.can_write_admin_content(auth.uid()));

-- storage objects (media bucket)
DROP POLICY IF EXISTS "media_bucket_admin_write" ON storage.objects;
DROP POLICY IF EXISTS "media_bucket_admin_update" ON storage.objects;
DROP POLICY IF EXISTS "media_bucket_admin_delete" ON storage.objects;

CREATE POLICY "media_bucket_admin_write"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'media' AND public.can_write_admin_content(auth.uid()));

CREATE POLICY "media_bucket_admin_update"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'media' AND public.can_write_admin_content(auth.uid()));

CREATE POLICY "media_bucket_admin_delete"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'media' AND public.can_write_admin_content(auth.uid()));

-- ============ AUDIT LOGS ============
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  before_data JSONB,
  after_data JSONB,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "audit_logs_admin_read" ON public.audit_logs;
DROP POLICY IF EXISTS "audit_logs_admin_insert" ON public.audit_logs;
DROP POLICY IF EXISTS "audit_logs_admin_delete" ON public.audit_logs;

CREATE POLICY "audit_logs_admin_read"
ON public.audit_logs
FOR SELECT
TO authenticated
USING (public.is_admin_role(auth.uid()));

CREATE POLICY "audit_logs_admin_insert"
ON public.audit_logs
FOR INSERT
TO authenticated
WITH CHECK (
  public.can_write_admin_content(auth.uid())
  AND (admin_id IS NULL OR admin_id = auth.uid())
);

CREATE POLICY "audit_logs_admin_delete"
ON public.audit_logs
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'super_admin'));

CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON public.audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_admin_id ON public.audit_logs (admin_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON public.audit_logs (entity_type, entity_id);

-- ============ PII ENCRYPTION COLUMNS ============
ALTER TABLE public.submission_profile
  ADD COLUMN IF NOT EXISTS name_enc TEXT,
  ADD COLUMN IF NOT EXISTS gender_enc TEXT,
  ADD COLUMN IF NOT EXISTS age_enc TEXT,
  ADD COLUMN IF NOT EXISTS nationality_enc TEXT,
  ADD COLUMN IF NOT EXISTS retention_until TIMESTAMPTZ NOT NULL DEFAULT (now() + INTERVAL '1 year');

CREATE INDEX IF NOT EXISTS idx_submission_profile_retention_until
  ON public.submission_profile (retention_until);
