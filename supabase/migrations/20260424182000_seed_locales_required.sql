-- Ensure required locale codes exist for submissions/question/result FK integrity.
-- App locale values: ko, en, zh-CN, ja

INSERT INTO public.locales (
  code,
  name,
  native_name,
  is_default,
  display_order,
  is_active
)
VALUES
  ('ko', 'Korean', 'Korean', true, 1, true),
  ('en', 'English', 'English', false, 2, true),
  ('zh-CN', 'Chinese (Simplified)', 'Simplified Chinese', false, 3, true),
  ('ja', 'Japanese', 'Japanese', false, 4, true)
ON CONFLICT (code) DO UPDATE
SET
  name = EXCLUDED.name,
  native_name = EXCLUDED.native_name,
  is_default = EXCLUDED.is_default,
  display_order = EXCLUDED.display_order,
  is_active = EXCLUDED.is_active;
