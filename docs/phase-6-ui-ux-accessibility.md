# Phase 6 UI/UX and Accessibility Refinement

## Scope

Implemented cross-page UI/UX and accessibility hardening for public flow and shared UI primitives:

- touch target and focus visibility normalization
- keyboard-first navigation support (`Skip to content`)
- loading/error announcement improvements
- semantic role and ARIA updates in question/profile/result flows
- responsive/mobile baseline token updates

## Updated Files

- `src/index.css`
- `tailwind.config.ts`
- `src/components/PageHeader.tsx`
- `src/components/ShareButtons.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/checkbox.tsx`
- `src/components/ui/radio-group.tsx`
- `src/components/ui/textarea.tsx`
- `src/pages/MainLinks.tsx`
- `src/pages/TourStart.tsx`
- `src/pages/TourProfile.tsx`
- `src/pages/TourQuestions.tsx`
- `src/pages/TourResult.tsx`
- `src/pages/ShareLanding.tsx`
- `src/pages/ErrorPage.tsx`

## Added Test

- `src/test/page-header-accessibility.test.tsx`
  - verifies skip link rendering
  - verifies active locale button state via `aria-pressed`

## Key Improvements

1. Global UI token and interaction baseline
- Added global font imports for multi-locale typography.
- Added `skip-link` style and focus ring visibility.
- Added minimum target size rules (`44px`) for interactive controls.
- Added reduced motion handling for animation/transition.
- Standardized card/button radius and transition timing in base classes.

2. Shared header accessibility
- Replaced tablist-like locale switcher semantics with explicit toggle buttons.
- Added `aria-pressed` and accessible labels for locale state.
- Added top-level keyboard skip link to `#main-content`.

3. Form and survey accessibility
- Added `aria-invalid`, `aria-describedby`, and `role="alert"` for validation errors.
- Converted gender and consent blocks to semantic `fieldset` sections.
- Improved select/input control size and readability for mobile.
- Added `radiogroup` semantics for question choices with `role="radio"` and `aria-checked`.

4. Status and error communication
- Added `role="status"` and `aria-live="polite"` to loading states.
- Added alert semantics to error page content.
- Added query upsert error handling in survey answer submit flow.

5. Responsive behavior
- Added custom breakpoints in Tailwind config:
  - `xs: 360`
  - `mobile-390: 390`
  - `mobile-480: 480`
