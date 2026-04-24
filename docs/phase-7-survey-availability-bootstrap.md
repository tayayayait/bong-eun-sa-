# Phase 7 Survey Availability Bootstrap

## Root Cause

Public survey flow can route to `/:locale/error?reason=survey-inactive` when public content is not available.

During investigation, the linked Supabase project returned:

- `active survey_versions`: `0`
- `published survey_questions`: `0`
- `active result_types`: `0`

With no public survey data, `TourQuestions` correctly falls back to the `survey-inactive` error page.

## Changes

1. Added bootstrap migration:
- `supabase/migrations/20260424190000_seed_minimum_public_survey.sql`
- Behavior:
  - If there is no active survey version, create one default active version.
  - If there are no active result types, seed 4 active result types + translations.
  - If the active survey version has no published question, seed 1 published question with choices/translations/scores.
  - Idempotent by design (`ON CONFLICT` and conditional checks).

2. Updated `TourProfile` (`src/pages/TourProfile.tsx`):
- Added preflight availability check before creating a submission:
  - active survey version exists
  - published questions exist for that version
  - active result types exist
- If unavailable, redirects directly to `survey-inactive` error route instead of creating a dead-end submission.

3. Updated `TourQuestions` (`src/pages/TourQuestions.tsx`):
- Query now uses submission-specific `survey_version_id` to avoid cross-version question mixing.
- Legacy submissions with `survey_version_id = null` are backfilled from the latest active version.
- No active result types now short-circuits to `survey-inactive` immediately.

4. Multilingual seed correction (2026-04-24):
- Added migration:
  - `supabase/migrations/20260424213000_localize_seed_content.sql`
- Purpose:
  - overwrite seeded `question_translations`, `choice_translations`, and `result_type_translations`
  - ensure `ko`, `en`, `zh-CN`, `ja` each have locale-specific text instead of English-only placeholders

5. Frontend guard for already-seeded environments:
- Added locale fallback normalization utility:
  - `src/lib/seedContentI18n.ts`
- Applied to:
  - `src/pages/TourQuestions.tsx`
  - `src/pages/TourResult.tsx`
  - `src/pages/ShareLanding.tsx`
- Behavior:
  - If a seeded locale row still contains English fallback text, the UI maps it to locale-appropriate copy for that seed content.
  - Non-seeded/custom admin-authored translations are not overridden.

## Operational Note

To apply the bootstrap seed to the linked Supabase project, run:

```bash
supabase db push
```

After push, verify public availability:

```sql
select count(*) from public.survey_versions where is_active = true;
select count(*) from public.survey_questions where is_published = true;
select count(*) from public.result_types where is_active = true;
```
