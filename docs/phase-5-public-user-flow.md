# Phase 5 Public User Flow Enhancements

## Scope

Implemented public flow reinforcement for survey participants:

- in-progress session backup/recovery
- shared share action component
- dedicated public error page and route
- stronger error routing for result/share/question flows

## Added Files

- `src/lib/tourSession.ts`
- `src/components/ShareButtons.tsx`
- `src/pages/ErrorPage.tsx`
- `src/test/tour-session.test.ts`

## Updated Files

- `src/pages/TourQuestions.tsx`
- `src/pages/TourResult.tsx`
- `src/pages/ShareLanding.tsx`
- `src/App.tsx`

## Implemented Details

1. Question flow session recovery
- Added localStorage snapshot persistence for ongoing survey state:
  - `submissionId`
  - `locale`
  - `step`
  - `answers`
  - `updatedAt`
- Expiry policy: 24 hours (`TOUR_PROGRESS_TTL_MS`)
- Recovery dialog behavior:
  - Continue with saved progress
  - Start over (deletes `submission_answers` for current submission)
- Completed surveys now clear local snapshot state.

2. Share action modularization
- Added `ShareButtons` component used by public result/share pages.
- Supported actions:
  - Web Share API (if available)
  - Copy link (clipboard)
  - X/Twitter intent
  - Kakao sharer URL

3. Public error route/page
- Added locale route: `/:locale/error`
- Added `ErrorPage` with reason-based messages and actions:
  - retry
  - go home
- Integrated error redirects from:
  - `TourQuestions` (network/survey-inactive/result-missing)
  - `TourResult` (invalid-token/network/result-missing)
  - `ShareLanding` (invalid-token/network/result-missing)

4. Share landing upgrade
- Replaced immediate redirect-only behavior with public preview page:
  - result image/summary preview
  - open result action
  - share actions
  - OG title/description tags rendered in page head

## Notes

- OG tags are dynamically rendered in SPA runtime; crawler-level static OG support still requires SSR or pre-render infrastructure.
