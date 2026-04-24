# 봉은사 다국어 안내 통합 웹사이트 — Gap 분석 및 구현 계획

## 개요

`xml예시.md` 상세서(섹션 0~19)와 현재 코드베이스를 비교 분석한 결과, **라우팅과 기본 목록 조회 수준의 골격**만 구현된 상태입니다. 관리자 CRUD 편집, 보안/개인정보, 결과 공유, 세션 복구, 디자인 토큰 정비, 테스트 등 핵심 기능이 미구현입니다.

---

## ✅ 이미 구현된 부분

| 영역 | 구현 수준 |
|---|---|
| **라우팅** | 공개 7개 + 관리자 6개 라우트 매칭 완료 ([App.tsx](file:///c:/Users/dbcdk/Desktop/%EB%B4%89%EC%9D%80%EC%82%AC/src/App.tsx)) |
| **DB 스키마** | 핵심 15개 테이블 마이그레이션 완료, Supabase 타입 생성됨 |
| **공개 - 메인 링크 페이지** | Supabase 조회 + 렌더링 기본 동작 |
| **공개 - 투어 시작** | 소개 화면 기본 렌더링 |
| **공개 - 프로필 입력** | 4개국어 폼, 유효성 검증, Supabase 저장 |
| **공개 - 설문 진행** | 전각 설명 + 질문 화면, 선택 → 서버 upsert, 결과 계산(점수합산/동점처리) |
| **공개 - 결과 페이지** | 결과 이미지/설명 렌더링 기본 동작 |
| **관리자 - 로그인** | Supabase Auth 기반 로그인 |
| **관리자 - 대시보드** | 4개 지표 카드 + 일자별/결과유형 차트 |
| **관리자 - 링크 관리** | CRUD + 드래그 순서 변경 |
| **관리자 - 문항 목록** | 목록 조회 (편집 폼 미구현) |
| **관리자 - 결과 유형 목록** | 목록 조회 (편집 폼 미구현) |
| **관리자 - 참여 데이터** | 기본 테이블 조회 |
| **관리자 - QR 관리** | QR 생성/다운로드 기본 동작 |
| **i18n** | ko/en/zh-CN/ja 딕셔너리 + provider 구현 |

---

## ❌ 미구현/누락 항목 분석

> [!IMPORTANT]
> 아래 항목들이 상세서 요구사항 대비 누락된 핵심 기능입니다.

### 🔴 P0 — 핵심 기능 누락 (필수 우선 구현)

| # | 항목 | 상세서 섹션 | 설명 |
|---|---|---|---|
| 1 | **관리자 문항 편집 폼** | 5.5.2 | 4개국어 전각명/설명/질문/선택지 입력, 이미지 업로드, 배점(결과유형별 0~5점) |
| 2 | **관리자 결과유형 편집 폼** | 5.6 | 4개국어 결과명/요약/상세설명/공유문구, 결과이미지/공유이미지, 추천전각 |
| 3 | **결과 공유 기능** | 4.7.3 | 카카오톡 SDK, X Web Intent, Web Share API, 링크 복사 |
| 4 | **엑셀 다운로드** | 5.7.3 | xlsx 생성, 권한별 컬럼 차등, 파일 암호화/관리자 재인증 |
| 5 | **개인정보 암호화** | 14.1 | AES-256-GCM으로 이름/성별/나이/국적 암호화 저장 |

### 🟠 P1 — 중요 기능 누락

| # | 항목 | 상세서 섹션 | 설명 |
|---|---|---|---|
| 6 | **설문 세션 임시저장/복구** | 4.6.6 | localStorage 백업 + 24시간 내 미완료 세션 복구 모달 |
| 7 | **관리자 대시보드 확장** | 5.3.2 | 국적별(horizontal bar), 성별(donut), 나이대(bar) 차트 + 기간필터(7/30/90일) |
| 8 | **관리자 참여데이터 강화** | 5.7.1~5.7.2 | 7개 필터, 페이지네이션(20/50/100), 개인정보 마스킹, 상세보기 |
| 9 | **audit_logs 테이블 & UI** | 5.10, 14.2 | 변경이력 기록 + 관리자 열람 페이지 |
| 10 | **관리자 미디어 관리** | 5.8 | 이미지 업로드/교체/alt 관리, 파일 형식/크기 검증 |
| 11 | **관리자 설정** | 2.2 라우트 | 언어, 외부 링크 기본값, 보안 정책 설정 |
| 12 | **ShareLanding OG 태그** | 4.7.4 | 서버 렌더링 OG 메타 태그 (현재 SPA이므로 대안 필요) |

### 🟡 P2 — 디자인/UX 정비

| # | 항목 | 상세서 섹션 | 설명 |
|---|---|---|---|
| 13 | **디자인 토큰 CSS 변수** | 6.1~6.6 | 16개 컬러토큰, 8단계 간격, 라운드/그림자 토큰을 CSS 변수로 정의 |
| 14 | **폰트 체계** | 6.3 | Noto Sans KR/SC/JP + Inter, 언어별 font-family 동적 적용 |
| 15 | **공개 오류 화면** | 4.8 | 언어 코드 오류, 결과 토큰 없음, 네트워크 오류, 설문 비활성화 처리 |
| 16 | **버튼/카드/입력 규격** | 7.1~7.4 | 상세서 정의 variant(primary/secondary/ghost/destructive/disabled) 맞춤 |
| 17 | **반응형 규격** | 8.1~8.3 | 모바일 360~480px 캔버스 중앙, 관리자 사이드바 접힘/펼침 |
| 18 | **애니메이션 규격** | 10.1 | 설문 전환 220ms, 버튼 150ms, 모달/토스트 180ms |

### 🔵 P3 — 보안/운영

| # | 항목 | 상세서 섹션 | 설명 |
|---|---|---|---|
| 19 | **관리자 권한 3단계** | 14.2 | SUPER_ADMIN, CONTENT_MANAGER, ANALYST 역할 분리 |
| 20 | **로그인 실패 제한** | 5.2 | 5회 실패 → 15분 잠금 |
| 21 | **CSRF 보호** | 14.2 | 상태 변경 API CSRF 토큰 |
| 22 | **뒤로가기 정책** | 4.6.5 | 브라우저 history로 이전 질문 복귀, 응답 수정 |
| 23 | **보관기간 만료/삭제** | 14.3 | 1년 후 개인정보 삭제/익명화 |
| 24 | **접근성 필수 구현** | 9.1~9.3 | WCAG 2.2 AA, aria 속성, 키보드 탐색, 터치 영역 44px |

### ⚪ P4 — 테스트/배포

| # | 항목 | 상세서 섹션 | 설명 |
|---|---|---|---|
| 25 | **scoring 유닛 테스트** | 17.3 | 배점 합산, 동점 처리 |
| 26 | **i18n fallback 테스트** | 17.3 | locale fallback, 번역 누락 |
| 27 | **프로필 유효성 테스트** | 17.3 | 입력 검증 |
| 28 | **빌드/린트 검증** | 18.1 | TypeScript strict, ESLint pass |
| 29 | **QR 형식 검증** | 5.9 | SVG/PNG 300dpi/PDF 다운로드 |
| 30 | **라우트 누락** | 2.2 | `/admin/media`, `/admin/settings`, `/admin/audit-logs` 라우트 추가 |

---

## Proposed Changes (우선순위 순)

### Phase 1: DB 스키마 보완

#### [NEW] [migration_audit_logs.sql](file:///c:/Users/dbcdk/Desktop/봉은사/supabase/migrations/new_audit_logs.sql)
- `audit_logs` 테이블 생성 (admin_id, action, entity_type, entity_id, before/after jsonb)
- `app_role` enum을 `admin` → `super_admin | content_manager | analyst` 로 확장
- `submission_profile`에 암호화 컬럼 추가 (`name_enc`, `gender_enc`, `age_enc`, `nationality_enc`, `retention_until`)

---

### Phase 2: 관리자 기능 완성

#### [MODIFY] [AdminQuestions.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminQuestions.tsx)
- 현재: 목록 조회만 (44줄)
- 추가: 편집 모달/페이지 — 4개국어 전각명/설명/질문/선택지 입력, 이미지 업로드, 배점 매트릭스 구현
- 공개 저장 조건 검증 (4국어 완료, 이미지 존재, 배점 입력)

#### [MODIFY] [AdminResults.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminResults.tsx)
- 현재: 목록 조회만 (40줄)
- 추가: 편집 폼 — 4개국어 결과명/요약/설명/공유문구, 이미지 업로드, 추천전각 선택

#### [MODIFY] [AdminDashboard.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminDashboard.tsx)
- 국적별 horizontal bar, 성별 donut, 나이대 bar 차트 추가
- 기간 필터 (최근 7일/30일/90일) 추가
- 차트 하단 데이터 테이블 추가 (접근성)

#### [MODIFY] [AdminSubmissions.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminSubmissions.tsx)
- 7개 필터 (기간, 언어, 국적, 성별, 나이대, 결과유형, 완료상태)
- 페이지네이션 (20/50/100건)
- 개인정보 마스킹 (김*수, A***)
- 엑셀 다운로드 버튼

#### [NEW] [AdminMedia.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminMedia.tsx)
- 이미지 업로드/교체/삭제
- 파일 형식(jpg/png/webp/svg), 크기(10MB) 검증
- alt 텍스트 다국어 관리

#### [NEW] [AdminSettings.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminSettings.tsx)
- 지원 언어 on/off, 기본 언어 설정
- 개인정보 보관기간 설정

#### [NEW] [AdminAuditLogs.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/admin/AdminAuditLogs.tsx)
- audit_logs 테이블 조회
- 관리자별/액션별 필터, 날짜 범위

#### [MODIFY] [App.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/App.tsx)
- `/admin/media`, `/admin/settings`, `/admin/audit-logs` 라우트 추가
- `AdminLayout` 사이드바에 메뉴 항목 추가

---

### Phase 3: 공개 사용자 기능 보강

#### [MODIFY] [TourResult.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/TourResult.tsx)
- 공유 버튼 영역 추가 (카카오톡/X/인스타그램/링크복사)
- 다시하기/메인으로 버튼 추가

#### [NEW] [ShareButtons.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/components/ShareButtons.tsx)
- 카카오 JS SDK 공유 템플릿
- X Web Intent URL
- Web Share API fallback
- Clipboard API (실패 시 URL 모달)

#### [MODIFY] [ShareLanding.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/ShareLanding.tsx)
- OG 메타 태그 동적 삽입 (react-helmet-async 활용)
- 결과 요약 정보 렌더링

#### [MODIFY] [TourQuestions.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/TourQuestions.tsx)
- localStorage 백업 로직 추가
- 세션 복구 모달 (이전 진행 이어하기)
- 뒤로가기 브라우저 history 연동

#### [NEW] [ErrorPage.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/ErrorPage.tsx)
- 네트워크 오류, 결과 토큰 없음, 설문 비활성화 인라인 처리

---

### Phase 4: 디자인 시스템 정비

#### [MODIFY] [index.css](file:///c:/Users/dbcdk/Desktop/봉은사/src/index.css)
- 상세서 6.1 기준 16개 CSS 변수 (`--color-bg-paper`, `--color-primary` 등)
- 간격/라운드/그림자 토큰
- Noto Sans KR/SC/JP, Inter 폰트 import

#### [MODIFY] [tailwind.config.ts](file:///c:/Users/dbcdk/Desktop/봉은사/tailwind.config.ts)
- 커스텀 breakpoint 추가 (xs:360, sm:390, md:480)
- 디자인 토큰 매핑

---

### Phase 5: 보안 & 개인정보

#### [NEW] [encryption.ts](file:///c:/Users/dbcdk/Desktop/봉은사/src/lib/encryption.ts)
- AES-256-GCM 암호화/복호화 유틸리티
- 키 관리는 환경변수 사용

#### [MODIFY] [TourProfile.tsx](file:///c:/Users/dbcdk/Desktop/봉은사/src/pages/TourProfile.tsx)
- 저장 시 개인정보 암호화 적용
- 통계용 코드(gender_code, age_band, nationality_code) 생성 후 별도 저장

---

### Phase 6: 테스트 & 배포

#### [NEW] [scoring.test.ts](file:///c:/Users/dbcdk/Desktop/봉은사/src/test/scoring.test.ts)
- 결과 유형 점수 합산 검증
- 동점 처리 (최근 10문항 / priority) 검증

#### [NEW] [validation.test.ts](file:///c:/Users/dbcdk/Desktop/봉은사/src/test/validation.test.ts)
- 프로필 입력 유효성 검증

---

## Verification Plan

### Automated Tests

기존 테스트 환경: `vitest` + `@testing-library/react` + `jsdom`

```bash
# 전체 테스트 실행
pnpm test

# 빌드 검증
pnpm build

# 린트 검증
pnpm lint
```

### 단계별 검증

| Phase | 검증 방법 |
|---|---|
| Phase 1 (DB) | Supabase 대시보드에서 마이그레이션 적용 확인 |
| Phase 2 (관리자) | 브라우저로 `/admin` 접속 → 각 관리 페이지 CRUD 동작 확인 |
| Phase 3 (공개) | 브라우저로 설문 전체 플로우 진행 → 공유 버튼 동작 확인 |
| Phase 4 (디자인) | 브라우저로 360px/390px/480px ViewPort에서 UI 확인 |
| Phase 5 (보안) | Supabase DB에서 암호화된 값 확인, audit_logs 기록 확인 |
| Phase 6 (테스트) | `pnpm test` 전체 통과, `pnpm build` 성공 |

### Manual Verification
- 사용자에게 `pnpm dev` 실행 후 브라우저에서 주요 플로우 직접 테스트 요청
- 모바일 디바이스 또는 Chrome DevTools 모바일 시뮬레이션으로 360px 레이아웃 확인

---

## Open Questions

1. **기술 스택 불일치**: 상세서는 Next.js App Router를 권장하지만, 현재 프로젝트는 **Vite + React SPA**로 구성되어 있습니다. OG 태그 서버 렌더링이 필요한 공유 기능에서 제한이 있습니다. **Next.js로 마이그레이션 vs 현재 SPA 유지(Vercel Edge Function 등으로 OG 처리)** 중 어떤 방향을 선호하시나요?

2. **ORM**: 상세서는 Prisma를 권장하지만 현재 Supabase client SDK를 직접 사용 중입니다. **Prisma 도입 vs Supabase SDK 유지** 중 어떤 방향으로 진행할까요?

3. **개인정보 암호화 키 관리**: AES-256-GCM 키를 현재 [.env](file:///c:/Users/dbcdk/Desktop/%EB%B4%89%EC%9D%80%EC%82%AC/.env)에 저장 중인데, 상세서는 KMS/Secret Manager를 권장합니다. **MVP 단계에서 [.env](file:///c:/Users/dbcdk/Desktop/%EB%B4%89%EC%9D%80%EC%82%AC/.env) 사용을 허용**할까요?

4. **작업 진행 순서**: 위 Phase 1→6 순서대로 진행해도 될까요, 아니면 특정 Phase를 우선하거나 건너뛸 항목이 있나요?
