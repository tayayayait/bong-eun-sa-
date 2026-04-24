
# 봉은사 다국어 안내 통합 웹사이트 — MVP 구현 계획

상세서를 기반으로 핵심 사용자/관리자 흐름을 먼저 구현하고, 이후 통계·엑셀·QR·권한 분리 등 고급 기능을 확장합니다.

## 기술 구성
- **프론트엔드**: React + Vite + TypeScript + Tailwind (상세서의 Next.js 대신 Lovable 표준 스택 사용, 라우팅은 React Router)
- **백엔드/DB/스토리지/인증**: Lovable Cloud (Supabase)
- **다국어**: `ko / en / zh-CN / ja` 4개. URL `/:locale/...` 구조, 기본 한국어 fallback
- **공유**: Web Share API + 링크 복사 + X(Web Intent). Kakao SDK는 추후
- **QR**: 클라이언트 라이브러리로 즉시 SVG/PNG 생성·다운로드

## 디자인 시스템 (상세서 6장 그대로 적용)
- 배경 `#FAF8F2`, 본문 `#1F2520`, Primary `#4F5632`(단청·승복 톤), 단청 빨강 `#A5361D`, 연꽃 금 `#C89B3C`, 보더 `#D9D6CC`
- 모바일 캔버스 최대 480px 중앙 정렬, 8px 그리드, radius 8px, 본문 16px 이상
- 폰트: Noto Sans KR / Inter / Noto Sans SC / Noto Sans JP (언어별 자동 적용)
- 톤: 사찰의 정적이고 종이질감 있는 미니멀, 장식 최소화, 단청 강조색은 화면당 최대 2개
- index.css에 모든 토큰을 HSL 변수로 등록하고 Tailwind에 매핑

## 데이터 모델 (Supabase, 상세서 11장 축약)
- `locales`, `shortcut_links` + `shortcut_link_translations`
- `survey_versions`, `survey_questions` + `question_translations`, `question_choices` + `choice_translations`
- `result_types` + `result_type_translations`, `choice_scores`
- `submissions`, `submission_profile`(개인정보 컬럼은 나중에 KMS 도입 전제로 일단 평문 + RLS 보호 + `gender_code/age_band/nationality_code` 통계 컬럼 별도 저장), `submission_answers`
- `media_assets` (Supabase Storage 버킷 `media` 사용)
- `user_roles` 테이블 + `app_role` enum + `has_role()` security definer (admin/user, MVP는 admin 단일)
- 모든 테이블 RLS 활성화. 공개 콘텐츠는 anon SELECT 허용, 제출은 anon INSERT/UPDATE 본인 토큰만, 관리자 작업은 `has_role(auth.uid(),'admin')`

## 시드 데이터 (자동 생성)
- 봉은사 대표 전각 30곳(일주문, 법왕루, 대웅전, 판전, 영산전, 명부전, 미륵대불, 종루, 선불당, 심검당 등)을 4개국어 샘플 문항으로 채움
- 결과 유형 5개(예: 지혜의 길/자비의 길/정진의 길/선정의 길/원력의 길)와 한 줄 요약·상세 설명·placeholder 이미지
- 모든 선택지에 결과 유형별 0~5 배점 자동 할당
- 메인 링크 5개(무인 사찰안내, 템플스테이, 갤러리, 유튜브, 인스타그램) 기본 등록

## 공개 사용자 화면 (MVP)
1. **`/`** — 브라우저 언어 감지 → `/:locale` 리다이렉트
2. **`/:locale` 메인 링크 페이지** — 봉은사 로고, 언어 세그먼트(한국어·EN·中文·日本語), 인트로, 56px 링크 버튼 리스트, 푸터
3. **`/:locale/tour` 시작 화면** — "나는 부처님 제자 중 누구일까?" 소개, 진행 방식 안내, 시작하기 CTA
4. **`/:locale/tour/profile` 프로필 + 동의** — 이름·성별·나이·국적(검색형 셀렉트, ISO alpha-2), 필수 동의 3개, 즉시 유효성 메시지
5. **`/:locale/tour/questions` 설문 진행** — 30문항 단일 플로우. 각 문항은 [전각 설명+지도 이미지+CTA] → [질문+5선택지] 두 화면. 우상단 `n/30` + 진행 바, 선택 시 250ms 후 자동 다음. 브라우저 뒤로가기 허용, localStorage + 서버 동시 저장, 24시간 내 미완료 세션 복구 모달
6. **`/:locale/tour/result/:token` 결과** — 결과 이미지, 결과명, 한 줄 요약, 상세 설명, 추천 전각, 공유(Web Share/X/링크 복사), 다시 하기, 메인으로
7. **`/:locale/share/:token`** — OG 메타 태그 포함 공유 진입 페이지(SPA 한계상 동적 메타는 react-helmet 수준으로 처리, 추후 edge function 강화 가능 명시)
8. **공개 오류 화면** — 잘못된 locale, 토큰 없음, 네트워크 오류, 설문 비활성 등 상세서 4.8 기준 처리

## 관리자 화면 (MVP)
- **`/admin/login`** — 이메일/비밀번호. 첫 가입자가 자동 admin 역할 부여(트리거)
- **`/admin` 대시보드** — 오늘/누적 참여자, 완료율, 평균 완료 시간 카드 + 일자별/국적/성별/나이대/결과 유형 차트(recharts), 차트 하단 동일 데이터 표
- **`/admin/links`** — 바로가기 추가/수정/삭제, 4개국어 라벨, URL, 아이콘, 노출 토글, 드래그 정렬, 열기 방식
- **`/admin/tour/questions`** — 30문항 목록(번역/이미지/배점/공개 상태 배지) + 편집 폼: 4개국어 전각명·설명·alt·질문·선택지, 전각/지도 이미지 업로드, 5선택지 × 결과 유형 배점 그리드. 공개 저장 시 필수값 전수 검증
- **`/admin/tour/results`** — 결과 유형 5~10개 관리, 우선순위, 4개국어 결과명/요약/상세/공유 문구, 결과·공유 이미지 업로드, 공개 토글
- **`/admin/submissions`** — 기간/언어/국적/성별/나이대/결과 유형/완료 상태 필터, 이름 마스킹 목록, 상세 보기, CSV 다운로드(MVP는 CSV, 엑셀 .xlsx는 확장에서)
- **`/admin/qr`** — locale별 QR 즉시 생성, UTM 파라미터 자동 부착, SVG/PNG 다운로드

## 핵심 로직
- **결과 계산**: 사용자가 선택한 모든 선택지의 `choice_scores`를 결과 유형별 합산 → 최대 점수 → 동점 시 최근 10문항 점수 → 그래도 동점이면 `priority` 낮은 순. `submissions.score_snapshot` JSON으로 저장
- **i18n**: 콘텐츠는 DB 번역 테이블, UI 문구는 `src/i18n/{locale}.json`. 누락 언어는 `ko` fallback + 관리자에서 누락 표시
- **세션 복구**: `submissions.token`을 localStorage 저장, 미완료 24시간 내 진입 시 복구 모달
- **접근성**: 모든 버튼 `<button>`/`<a>`, 진행 바에 `role=progressbar` + 텍스트 병행, focus ring, 44px 터치 영역, `prefers-reduced-motion` 대응

## 본 MVP의 의도적 단순화 (이후 확장)
- 개인정보는 RLS 보호 + 통계 컬럼 분리만 적용. **AES-256-GCM/KMS 암호화는 2단계**에서 도입(상세서 14.1)
- 권한은 단일 `admin`. 3단계(SUPER/CONTENT/ANALYST) 분리는 2단계
- 다운로드는 CSV. ExcelJS 기반 .xlsx + 비밀번호/재인증은 2단계
- Kakao SDK 공유, audit log, 보관 기간 자동 만료 잡, 백업은 2단계
- OG 메타는 helmet 기반. 완전한 SSR OG는 별도 edge function으로 추후 보강

이 MVP를 먼저 완성한 뒤, 원하시는 순서로 위 확장 항목을 차례로 붙이겠습니다.
