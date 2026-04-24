# Phase 2 Domain Logic & Tests

## Summary

Domain logic moved out of page components and covered with tests:

- Scoring logic extracted from `TourQuestions` to reusable module
- Profile validation schema extracted from `TourProfile` to reusable module
- i18n fallback logic extracted to pure functions and used by `I18nProvider`
- Unit tests added for scoring, validation, and i18n fallback

## Code Changes

- New scoring module:
  - `src/lib/scoring.ts`
  - Exports:
    - `computeScoreBuckets`
    - `pickBestResultTypeId`

- New profile validation module:
  - `src/lib/validation/profile.ts`
  - Exports:
    - `profileSchema`
    - `ProfileInput`

- Refactors:
  - `src/pages/TourQuestions.tsx` now uses scoring module
  - `src/pages/TourProfile.tsx` now uses shared `profileSchema`
  - `src/i18n/dict.ts` now exports:
    - `resolveLocale`
    - `translate`
  - `src/i18n/I18nProvider.tsx` now uses shared locale/translate helpers

## Tests Added

- `src/test/scoring.test.ts`
  - score aggregation
  - tie-break with recent window
  - priority tie-break

- `src/test/validation.test.ts`
  - valid payload acceptance
  - blank name rejection
  - required consent rejection
  - nationality code length rejection

- `src/test/i18n-fallback.test.ts`
  - unsupported locale -> default locale
  - missing key -> default dictionary fallback
  - missing all -> explicit fallback text
