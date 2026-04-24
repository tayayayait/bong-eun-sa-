# Phase 4 Admin Data Filter/Export/Role Columns

## Scope

Implemented Phase 4 for admin submissions page:

- multi-filter query UI
- pagination and page size controls
- XLSX export
- role-based visible/exported columns

## Updated File

- `src/pages/admin/AdminSubmissions.tsx`

## Implemented Features

1. Filters
- Date range: `fromDate`, `toDate`
- Locale
- Status (`in_progress`, `completed`, `abandoned`)
- Result type
- Gender
- Age band
- Nationality
- Filter reset button

2. Pagination
- Page size selector: `20 / 50 / 100`
- Previous/Next page controls
- Filtered count + page count display

3. XLSX Export
- Replaced CSV with `.xlsx` download (`xlsx`)
- Exports currently filtered rows

4. Role-based columns
- `super_admin` / `admin`:
  - token shown
  - name shown unmasked
  - demographics shown
- `content_manager`:
  - token hidden
  - name shown masked
  - demographics shown
- `analyst`:
  - token hidden
  - name hidden
  - demographics shown

## Notes

- Page role is derived from current user roles in `user_roles`.
- Data source limit remains `5000` rows per load in current implementation.
