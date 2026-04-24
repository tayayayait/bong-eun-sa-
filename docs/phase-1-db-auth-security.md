# Phase 1 DB/Auth/Security

## Summary

Added migrations for Phase 1 foundation:

- Admin role model expanded: `super_admin`, `content_manager`, `analyst`
- Existing `admin` rows migrated to `super_admin`
- Admin helper functions added:
  - `has_any_role`
  - `is_admin_role`
  - `can_write_admin_content`
- RLS policies upgraded to use role-group checks instead of single `admin` checks
- `audit_logs` table created with RLS policies and indexes
- `submission_profile` encrypted columns added:
  - `name_enc`
  - `gender_enc`
  - `age_enc`
  - `nationality_enc`
  - `retention_until`
- Locale seed baseline enforced for FK integrity:
  - required codes: `ko`, `en`, `zh-CN`, `ja`
  - prevents `submissions_locale_fkey` conflicts on public survey submit
- Postgres enum expansion split from dependent runtime changes because new enum
  values cannot be used inside the same transaction that adds them

## Files

- Migrations:
  - `supabase/migrations/20260424085500_phase1_db_auth_security.sql`
  - `supabase/migrations/20260424090518_phase1_role_runtime_changes.sql`
  - `supabase/migrations/20260424182000_seed_locales_required.sql`
- Runtime changes depend on the committed enum values from the previous migration.
- Frontend role gate updates:
  - `src/pages/admin/AdminLayout.tsx`
  - `src/pages/admin/AdminLogin.tsx`
- Supabase type sync:
  - `src/integrations/supabase/types.ts`

## Operational Note

If `20260424085500_phase1_db_auth_security.sql` failed during `supabase db push`,
rerun `supabase db push` after pulling this split migration change. The enum
expansion now commits first, and the dependent role/policy/runtime updates run in
`20260424090518_phase1_role_runtime_changes.sql`.

If public survey submit returns `23503` with `submissions_locale_fkey`, run
`supabase db push` to apply `20260424182000_seed_locales_required.sql`, then verify:

`select code from public.locales order by code;`
