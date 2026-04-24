# Phase 3 Admin Content CRUD

## Summary

Implemented admin-side content CRUD editors for survey questions and result types.

## Admin Questions

Updated file:

- `src/pages/admin/AdminQuestions.tsx`

Implemented:

- Question list with edit/delete actions
- Create/edit dialog for:
  - question order
  - publish state
  - hall/map image URLs
  - 4-locale question translations
  - choices (add + edit)
  - score matrix per result type (0~5)
- Persist logic:
  - `survey_questions` insert/update
  - `question_translations` upsert
  - `question_choices` insert/update
  - `choice_translations` upsert
  - `choice_scores` upsert
- Active survey-version guard for new question creation

Constraint:

- Existing persisted choices are not deleted in this phase (safe update/add only).

## Admin Results

Updated file:

- `src/pages/admin/AdminResults.tsx`

Implemented:

- Result type list with edit/delete actions
- Create/edit dialog for:
  - code
  - priority
  - active state
  - result/share image URLs
  - 4-locale result translations (name/summary/detail/share/recommended halls)
- Persist logic:
  - `result_types` insert/update
  - `result_type_translations` upsert

## Verification

- Executed `npm test`
- Result: all tests passed (`12 passed`)
