# 봉은사 다국어 안내 통합 웹사이트 상세서 XML Structure Example

This XML example preserves the section, table, list, paragraph, and code-block structure from the source specification.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<specification id="bongeunsa-multilingual-guide" language="ko" source="상세서.md">
  <section level="1" id="section-1" title="봉은사 다국어 안내 통합 웹사이트 상세서">
    <list sequence="1" type="unordered">
      <item>문서 목적: 실제 구현 시 개발자와 디자이너가 그대로 기준으로 사용할 화면, UX, UI, 데이터, 상태, 예외 처리 명세를 정의한다.</item>
      <item>작성일: 2026-04-24</item>
      <item>대상 서비스: 봉은사 방문객용 다국어 안내 링크 페이지, 무인 사찰안내 `Who am I` 설문, 관리자 CMS/통계 시스템</item>
      <item>지원 언어: 한국어 `ko`, 영어 `en`, 중국어 간체 `zh-CN`, 일본어 `ja`</item>
      <item>참조 샘플: `https://smore.im/quiz/2qiakzOKP2`</item>
      <item>샘플에서 확인한 적용 기준: 시작 화면, `n/30` 진행 표시, 전각 설명 단계, 질문 단계, 5개 선택지, 중앙 정렬형 모바일 단일 플로우 UX</item>
    </list>
    <section level="2" id="0." title="0. 확정 사항과 미확정 사항">
      <section level="3" id="0.1" title="0.1 확정 사항">
        <table sequence="2">
          <columns>
            <column index="1" name="구분" />
            <column index="2" name="확정 기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="구분">주 사용 환경</cell>
              <cell column="확정 기준">사찰 리플렛 QR을 스캔한 모바일 브라우저</cell>
            </row>
            <row index="2">
              <cell column="구분">언어</cell>
              <cell column="확정 기준">한국어, 영어, 중국어, 일본어</cell>
            </row>
            <row index="3">
              <cell column="구분">사용자 페이지</cell>
              <cell column="확정 기준">링크트리형 메인 페이지, 무인 사찰안내 설문, 결과 공유 페이지</cell>
            </row>
            <row index="4">
              <cell column="구분">관리자 페이지</cell>
              <cell column="확정 기준">바로가기 링크 관리, 다국어 설문 콘텐츠 관리, 결과 유형 관리, 참여자 통계, 엑셀 다운로드, QR 이미지 다운로드</cell>
            </row>
            <row index="5">
              <cell column="구분">설문 문항</cell>
              <cell column="확정 기준">약 30개, 5지 선다형</cell>
            </row>
            <row index="6">
              <cell column="구분">설문 결과</cell>
              <cell column="확정 기준">점수 합산 기반 5~10개 유형</cell>
            </row>
            <row index="7">
              <cell column="구분">개인정보</cell>
              <cell column="확정 기준">이름, 성별, 나이, 국적, 동의값 수집</cell>
            </row>
            <row index="8">
              <cell column="구분">보안</cell>
              <cell column="확정 기준">개인정보 암호화 저장, 관리자 인증 필수</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="0.2" title="0.2 미확정 사항">
        <table sequence="3">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="현재 상태" />
            <column index="3" name="본 문서의 처리 기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">실제 30개 문항 원문</cell>
              <cell column="현재 상태">확실한 정보 없음</cell>
              <cell column="본 문서의 처리 기준">CMS 데이터 구조와 작성 규칙만 정의</cell>
            </row>
            <row index="2">
              <cell column="항목">실제 전각 이미지/지도 이미지</cell>
              <cell column="현재 상태">확실한 정보 없음</cell>
              <cell column="본 문서의 처리 기준">이미지 규격, 업로드 정책, 노출 위치 정의</cell>
            </row>
            <row index="3">
              <cell column="항목">실제 결과 유형명</cell>
              <cell column="현재 상태">확실한 정보 없음</cell>
              <cell column="본 문서의 처리 기준">5~10개까지 관리자가 구성 가능한 구조로 정의</cell>
            </row>
            <row index="4">
              <cell column="항목">중국어 간체/번체 여부</cell>
              <cell column="현재 상태">확실한 정보 없음</cell>
              <cell column="본 문서의 처리 기준">기본은 `zh-CN` 간체로 정의, 번체 필요 시 `zh-TW` 추가</cell>
            </row>
            <row index="5">
              <cell column="항목">봉은사 공식 브랜드 컬러 상세 가이드</cell>
              <cell column="현재 상태">확실한 정보 없음</cell>
              <cell column="본 문서의 처리 기준">사찰/단청/명상 맥락에 맞춘 웹 전용 팔레트 정의</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="1." title="1. 기술 스택 기준">
      <section level="3" id="1.1" title="1.1 권장 스택">
        <table sequence="4">
          <columns>
            <column index="1" name="영역" />
            <column index="2" name="기술" />
            <column index="3" name="적용 기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="영역">프론트엔드</cell>
              <cell column="기술">Next.js App Router, React, TypeScript</cell>
              <cell column="적용 기준">다국어 라우팅, 서버 렌더링 OG 태그, 관리자 화면 구현</cell>
            </row>
            <row index="2">
              <cell column="영역">스타일</cell>
              <cell column="기술">Tailwind CSS 또는 CSS Modules</cell>
              <cell column="적용 기준">디자인 토큰 기반 구현, 모바일 우선 반응형</cell>
            </row>
            <row index="3">
              <cell column="영역">백엔드</cell>
              <cell column="기술">Next.js Route Handlers 또는 Node.js NestJS/Express</cell>
              <cell column="적용 기준">REST API, 관리자 인증, 통계/엑셀 다운로드</cell>
            </row>
            <row index="4">
              <cell column="영역">DB</cell>
              <cell column="기술">PostgreSQL</cell>
              <cell column="적용 기준">다국어 콘텐츠, 설문 응답, 통계 집계</cell>
            </row>
            <row index="5">
              <cell column="영역">ORM</cell>
              <cell column="기술">Prisma</cell>
              <cell column="적용 기준">스키마 이력 관리, 타입 안정성</cell>
            </row>
            <row index="6">
              <cell column="영역">파일 저장소</cell>
              <cell column="기술">S3 호환 스토리지 또는 Supabase Storage</cell>
              <cell column="적용 기준">전각 이미지, 지도 이미지, 결과 이미지, QR 파일</cell>
            </row>
            <row index="7">
              <cell column="영역">인증</cell>
              <cell column="기술">세션 기반 HttpOnly Cookie + CSRF</cell>
              <cell column="적용 기준">관리자 페이지 보호</cell>
            </row>
            <row index="8">
              <cell column="영역">엑셀</cell>
              <cell column="기술">ExcelJS</cell>
              <cell column="적용 기준">개인정보/응답 데이터 다운로드</cell>
            </row>
            <row index="9">
              <cell column="영역">QR 생성</cell>
              <cell column="기술">SVG 우선, PNG/PDF 보조</cell>
              <cell column="적용 기준">인쇄용 고해상도 파일 생성</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="1.2" title="1.2 패키지 관리">
        <list sequence="5" type="unordered">
          <item>의존성 설치는 `pnpm`을 우선 사용한다.</item>
          <item>예시 명령:</item>
        </list>
        <code_block sequence="6" language="bash"><![CDATA[
pnpm install
pnpm dev
pnpm test
pnpm build
]]></code_block>
      </section>
    </section>
    <section level="2" id="2." title="2. 정보 구조와 라우팅">
      <section level="3" id="2.1" title="2.1 공개 사용자 라우트">
        <table sequence="7">
          <columns>
            <column index="1" name="URL" />
            <column index="2" name="화면" />
            <column index="3" name="인증" />
            <column index="4" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="URL">`/`</cell>
              <cell column="화면">언어 감지/기본 언어 리다이렉트</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">브라우저 언어 또는 기본 `ko`로 이동</cell>
            </row>
            <row index="2">
              <cell column="URL">`/:locale`</cell>
              <cell column="화면">메인 링크 페이지</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">링크트리형 안내 허브</cell>
            </row>
            <row index="3">
              <cell column="URL">`/:locale/tour`</cell>
              <cell column="화면">무인 사찰안내 시작</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">소개, 개인정보 동의 진입</cell>
            </row>
            <row index="4">
              <cell column="URL">`/:locale/tour/profile`</cell>
              <cell column="화면">개인정보 입력</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">이름, 성별, 나이, 국적, 동의</cell>
            </row>
            <row index="5">
              <cell column="URL">`/:locale/tour/questions`</cell>
              <cell column="화면">설문 진행</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">30개 문항 단일 플로우</cell>
            </row>
            <row index="6">
              <cell column="URL">`/:locale/tour/result/:token`</cell>
              <cell column="화면">결과 페이지</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">제출자 결과, 공유 버튼</cell>
            </row>
            <row index="7">
              <cell column="URL">`/:locale/share/:token`</cell>
              <cell column="화면">공유용 OG 페이지</cell>
              <cell column="인증">불필요</cell>
              <cell column="설명">카카오톡/X/OS 공유용 메타 태그</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="2.2" title="2.2 관리자 라우트">
        <table sequence="8">
          <columns>
            <column index="1" name="URL" />
            <column index="2" name="화면" />
            <column index="3" name="권한" />
            <column index="4" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="URL">`/admin/login`</cell>
              <cell column="화면">로그인</cell>
              <cell column="권한">공개</cell>
              <cell column="설명">관리자 로그인</cell>
            </row>
            <row index="2">
              <cell column="URL">`/admin`</cell>
              <cell column="화면">대시보드</cell>
              <cell column="권한">관리자</cell>
              <cell column="설명">참여자 수, 국적/성별/나이 통계</cell>
            </row>
            <row index="3">
              <cell column="URL">`/admin/links`</cell>
              <cell column="화면">바로가기 관리</cell>
              <cell column="권한">콘텐츠 관리자 이상</cell>
              <cell column="설명">메인 버튼 텍스트/URL/순서 관리</cell>
            </row>
            <row index="4">
              <cell column="URL">`/admin/tour/questions`</cell>
              <cell column="화면">문항 관리</cell>
              <cell column="권한">콘텐츠 관리자 이상</cell>
              <cell column="설명">전각, 설명, 질문, 선택지, 배점 관리</cell>
            </row>
            <row index="5">
              <cell column="URL">`/admin/tour/results`</cell>
              <cell column="화면">결과 유형 관리</cell>
              <cell column="권한">콘텐츠 관리자 이상</cell>
              <cell column="설명">결과명, 설명, 이미지, 공유 문구 관리</cell>
            </row>
            <row index="6">
              <cell column="URL">`/admin/media`</cell>
              <cell column="화면">미디어 관리</cell>
              <cell column="권한">콘텐츠 관리자 이상</cell>
              <cell column="설명">이미지 업로드/교체/alt 관리</cell>
            </row>
            <row index="7">
              <cell column="URL">`/admin/submissions`</cell>
              <cell column="화면">참여 데이터</cell>
              <cell column="권한">분석가 이상</cell>
              <cell column="설명">필터, 상세 조회, 엑셀 다운로드</cell>
            </row>
            <row index="8">
              <cell column="URL">`/admin/qr`</cell>
              <cell column="화면">QR 관리</cell>
              <cell column="권한">콘텐츠 관리자 이상</cell>
              <cell column="설명">인쇄용 QR 생성/다운로드</cell>
            </row>
            <row index="9">
              <cell column="URL">`/admin/settings`</cell>
              <cell column="화면">설정</cell>
              <cell column="권한">최고 관리자</cell>
              <cell column="설명">언어, 외부 링크 기본값, 보안 정책</cell>
            </row>
            <row index="10">
              <cell column="URL">`/admin/audit-logs`</cell>
              <cell column="화면">변경 이력</cell>
              <cell column="권한">최고 관리자</cell>
              <cell column="설명">관리자 작업 로그</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="3." title="3. 사용자 흐름">
      <section level="3" id="3.1" title="3.1 공개 사용자 기본 흐름">
        <code_block sequence="9" language="mermaid"><![CDATA[
flowchart TD
  A["리플렛 QR 스캔"] --> B["언어별 메인 페이지"]
  B --> C["무인 사찰안내 선택"]
  C --> D["서비스 소개 화면"]
  D --> E["개인정보 수집 및 동의"]
  E --> F["프로필 입력"]
  F --> G["전각 설명 화면"]
  G --> H["질문/선택지 화면"]
  H --> I{"마지막 문항인가"}
  I -- "아니오" --> G
  I -- "예" --> J["결과 계산"]
  J --> K["결과 페이지"]
  K --> L["카카오톡/X/인스타그램 공유 또는 링크 복사"]
]]></code_block>
      </section>
      <section level="3" id="3.2" title="3.2 메인 페이지 외부 링크 흐름">
        <list sequence="10" type="unordered">
          <item>사용자가 외부 링크 버튼을 탭하면 새 탭 또는 현재 탭 이동 정책을 링크별로 지정한다.</item>
          <item>예약/갤러리/SNS는 기본 `target=_blank`로 연다.</item>
          <item>내부 투어 링크는 같은 탭에서 이동한다.</item>
          <item>외부 링크 실패 시 사용자에게 `링크를 열 수 없습니다. 잠시 후 다시 시도해 주세요.` 토스트를 표시한다.</item>
        </list>
      </section>
      <section level="3" id="3.3" title="3.3 설문 진행 흐름">
        <table sequence="11">
          <columns>
            <column index="1" name="단계" />
            <column index="2" name="화면" />
            <column index="3" name="필수 액션" />
            <column index="4" name="다음 조건" />
          </columns>
          <rows>
            <row index="1">
              <cell column="단계">1</cell>
              <cell column="화면">소개</cell>
              <cell column="필수 액션">`시작하기` 탭</cell>
              <cell column="다음 조건">개인정보 동의 화면 이동</cell>
            </row>
            <row index="2">
              <cell column="단계">2</cell>
              <cell column="화면">동의</cell>
              <cell column="필수 액션">필수 동의 체크</cell>
              <cell column="다음 조건">프로필 입력 활성화</cell>
            </row>
            <row index="3">
              <cell column="단계">3</cell>
              <cell column="화면">프로필</cell>
              <cell column="필수 액션">이름/성별/나이/국적 입력</cell>
              <cell column="다음 조건">유효성 통과 시 설문 시작</cell>
            </row>
            <row index="4">
              <cell column="단계">4</cell>
              <cell column="화면">전각 설명</cell>
              <cell column="필수 액션">설명 읽기, 지도 확인</cell>
              <cell column="다음 조건">`질문 보기` 탭</cell>
            </row>
            <row index="5">
              <cell column="단계">5</cell>
              <cell column="화면">질문</cell>
              <cell column="필수 액션">5개 선택지 중 1개 선택</cell>
              <cell column="다음 조건">자동 또는 버튼으로 다음 단계</cell>
            </row>
            <row index="6">
              <cell column="단계">6</cell>
              <cell column="화면">결과</cell>
              <cell column="필수 액션">결과 확인</cell>
              <cell column="다음 조건">공유/처음으로 이동 가능</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="3.4" title="3.4 관리자 흐름">
        <code_block sequence="12" language="mermaid"><![CDATA[
flowchart TD
  A["관리자 로그인"] --> B["대시보드"]
  B --> C["바로가기 관리"]
  B --> D["문항/선택지 관리"]
  B --> E["결과 유형 관리"]
  B --> F["참여자 통계"]
  F --> G["엑셀 다운로드"]
  B --> H["QR 다운로드"]
  C --> I["저장"]
  D --> I
  E --> I
  I --> J["변경 이력 기록"]
]]></code_block>
      </section>
    </section>
    <section level="2" id="4." title="4. 공개 화면 상세 명세">
      <section level="3" id="4.1" title="4.1 공통 모바일 화면 프레임">
        <table sequence="13">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">기준 해상도</cell>
              <cell column="규격">390 x 844px</cell>
            </row>
            <row index="2">
              <cell column="항목">최소 지원 폭</cell>
              <cell column="규격">360px</cell>
            </row>
            <row index="3">
              <cell column="항목">공개 화면 최대 폭</cell>
              <cell column="규격">480px</cell>
            </row>
            <row index="4">
              <cell column="항목">정렬</cell>
              <cell column="규격">`body` 중앙 정렬, 화면 폭이 480px 초과 시 모바일 캔버스를 중앙 배치</cell>
            </row>
            <row index="5">
              <cell column="항목">좌우 패딩</cell>
              <cell column="규격">20px, 360px 이하에서는 16px</cell>
            </row>
            <row index="6">
              <cell column="항목">상단 안전 영역</cell>
              <cell column="규격">`padding-top: max(16px, env(safe-area-inset-top))`</cell>
            </row>
            <row index="7">
              <cell column="항목">하단 안전 영역</cell>
              <cell column="규격">`padding-bottom: max(24px, env(safe-area-inset-bottom))`</cell>
            </row>
            <row index="8">
              <cell column="항목">세로 간격</cell>
              <cell column="규격">8px 단위 그리드 사용</cell>
            </row>
            <row index="9">
              <cell column="항목">기본 배경</cell>
              <cell column="규격">`--color-bg-paper`</cell>
            </row>
            <row index="10">
              <cell column="항목">본문 최소 폰트</cell>
              <cell column="규격">16px</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="4.2" title="4.2 언어 선택 동작">
        <table sequence="14">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">표시 위치</cell>
              <cell column="규격">메인 페이지 상단, 설문/결과 화면 우상단</cell>
            </row>
            <row index="2">
              <cell column="항목">형식</cell>
              <cell column="규격">4분할 세그먼트 컨트롤</cell>
            </row>
            <row index="3">
              <cell column="항목">항목</cell>
              <cell column="규격">`한국어`, `EN`, `中文`, `日本語`</cell>
            </row>
            <row index="4">
              <cell column="항목">높이</cell>
              <cell column="규격">44px</cell>
            </row>
            <row index="5">
              <cell column="항목">최소 항목 폭</cell>
              <cell column="규격">64px</cell>
            </row>
            <row index="6">
              <cell column="항목">선택 상태</cell>
              <cell column="규격">배경 `#4F5632`, 텍스트 `#FFFFFF`</cell>
            </row>
            <row index="7">
              <cell column="항목">비선택 상태</cell>
              <cell column="규격">배경 `#FFFFFF`, 텍스트 `#33382E`, 테두리 `#D9D6CC`</cell>
            </row>
            <row index="8">
              <cell column="항목">언어 변경 시</cell>
              <cell column="규격">현재 화면의 동일 콘텐츠를 선택 언어로 교체</cell>
            </row>
            <row index="9">
              <cell column="항목">번역 누락 시</cell>
              <cell column="규격">기본 한국어 텍스트 표시 + 관리자에서 누락 상태 노출</cell>
            </row>
            <row index="10">
              <cell column="항목">접근성</cell>
              <cell column="규격">`aria-label=&quot;언어 선택&quot;`, 현재 언어에 `aria-current=&quot;true&quot;`</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="4.3" title="4.3 메인 링크 페이지">
        <section level="4" id="4.3.1" title="4.3.1 목적">
          <paragraph>방문자가 QR 접속 후 필요한 안내, 예약, 갤러리, SNS 링크를 2번 이내 탭으로 열 수 있게 한다.</paragraph>
        </section>
        <section level="4" id="4.3.2" title="4.3.2 레이아웃">
          <table sequence="15">
            <columns>
              <column index="1" name="영역" />
              <column index="2" name="위치/크기" />
              <column index="3" name="내용" />
            </columns>
            <rows>
              <row index="1">
                <cell column="영역">Header</cell>
                <cell column="위치/크기">상단 72px</cell>
                <cell column="내용">봉은사 로고, 언어 선택</cell>
              </row>
              <row index="2">
                <cell column="영역">Intro</cell>
                <cell column="위치/크기">상단에서 96px 이내</cell>
                <cell column="내용">제목, 짧은 안내 문구</cell>
              </row>
              <row index="3">
                <cell column="영역">Link List</cell>
                <cell column="위치/크기">Intro 하단 24px</cell>
                <cell column="내용">바로가기 버튼 목록</cell>
              </row>
              <row index="4">
                <cell column="영역">Footer</cell>
                <cell column="위치/크기">최하단</cell>
                <cell column="내용">주소/저작권/개인정보처리방침 링크</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.3.3" title="4.3.3 콘텐츠 규격">
          <table sequence="16">
            <columns>
              <column index="1" name="요소" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="요소">로고</cell>
                <cell column="규격">가로 최대 132px, 세로 최대 48px</cell>
              </row>
              <row index="2">
                <cell column="요소">페이지 제목</cell>
                <cell column="규격">24px, weight 700, line-height 32px</cell>
              </row>
              <row index="3">
                <cell column="요소">보조 문구</cell>
                <cell column="규격">15px, line-height 22px, 최대 2줄</cell>
              </row>
              <row index="4">
                <cell column="요소">버튼 높이</cell>
                <cell column="규격">최소 56px</cell>
              </row>
              <row index="5">
                <cell column="요소">버튼 간격</cell>
                <cell column="규격">12px</cell>
              </row>
              <row index="6">
                <cell column="요소">버튼 아이콘</cell>
                <cell column="규격">24 x 24px, 왼쪽 정렬</cell>
              </row>
              <row index="7">
                <cell column="요소">버튼 라벨</cell>
                <cell column="규격">16px, weight 600</cell>
              </row>
              <row index="8">
                <cell column="요소">외부 링크 표시</cell>
                <cell column="규격">우측 `external-link` 아이콘 18px</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.3.4" title="4.3.4 기본 바로가기 항목">
          <table sequence="17">
            <columns>
              <column index="1" name="키" />
              <column index="2" name="기본 라벨 ko" />
              <column index="3" name="링크 유형" />
              <column index="4" name="기본 노출" />
            </columns>
            <rows>
              <row index="1">
                <cell column="키">`self_tour`</cell>
                <cell column="기본 라벨 ko">무인 사찰안내</cell>
                <cell column="링크 유형">내부 링크</cell>
                <cell column="기본 노출">노출</cell>
              </row>
              <row index="2">
                <cell column="키">`templestay`</cell>
                <cell column="기본 라벨 ko">템플스테이 예약</cell>
                <cell column="링크 유형">외부 링크</cell>
                <cell column="기본 노출">노출</cell>
              </row>
              <row index="3">
                <cell column="키">`gallery`</cell>
                <cell column="기본 라벨 ko">갤러리</cell>
                <cell column="링크 유형">외부 링크</cell>
                <cell column="기본 노출">노출</cell>
              </row>
              <row index="4">
                <cell column="키">`youtube`</cell>
                <cell column="기본 라벨 ko">유튜브</cell>
                <cell column="링크 유형">외부 링크</cell>
                <cell column="기본 노출">노출</cell>
              </row>
              <row index="5">
                <cell column="키">`instagram`</cell>
                <cell column="기본 라벨 ko">인스타그램</cell>
                <cell column="링크 유형">외부 링크</cell>
                <cell column="기본 노출">노출</cell>
              </row>
            </rows>
          </table>
        </section>
      </section>
      <section level="3" id="4.4" title="4.4 무인 사찰안내 시작 화면">
        <section level="4" id="4.4.1" title="4.4.1 목적">
          <paragraph>설문 콘셉트와 진행 방식을 짧게 안내하고 개인정보 수집 동의로 연결한다.</paragraph>
        </section>
        <section level="4" id="4.4.2" title="4.4.2 레이아웃">
          <table sequence="18">
            <columns>
              <column index="1" name="영역" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="영역">로고</cell>
                <cell column="규격">상단 중앙, 112 x 48px 이내</cell>
              </row>
              <row index="2">
                <cell column="영역">제목</cell>
                <cell column="규격">`나는 부처님 제자 중 누구일까?` 또는 언어별 번역, 28px/36px</cell>
              </row>
              <row index="3">
                <cell column="영역">부제</cell>
                <cell column="규격">`봉은사 사찰안내 프로그램`, 16px/24px</cell>
              </row>
              <row index="4">
                <cell column="영역">안내 카드</cell>
                <cell column="규격">배경 흰색, radius 8px, padding 20px</cell>
              </row>
              <row index="5">
                <cell column="영역">CTA</cell>
                <cell column="규격">하단 고정형 아님, 본문 아래 24px, 높이 56px</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.4.3" title="4.4.3 안내 문구 작성 규칙">
          <list sequence="19" type="unordered">
            <item>한 문단은 80자 이내로 작성한다.</item>
            <item>총 안내 텍스트는 모바일 기준 7줄 이내로 유지한다.</item>
            <item>`이동하며 관람하면서 응답하세요`처럼 현장 행동 지침은 별도 강조 블록으로 표시한다.</item>
          </list>
        </section>
      </section>
      <section level="3" id="4.5" title="4.5 개인정보 수집 및 동의 화면">
        <section level="4" id="4.5.1" title="4.5.1 입력 필드">
          <table sequence="20">
            <columns>
              <column index="1" name="필드" />
              <column index="2" name="타입" />
              <column index="3" name="필수" />
              <column index="4" name="유효성" />
              <column index="5" name="저장" />
            </columns>
            <rows>
              <row index="1">
                <cell column="필드">이름</cell>
                <cell column="타입">text</cell>
                <cell column="필수">예</cell>
                <cell column="유효성">1~40자, 숫자/특수문자 단독 불가</cell>
                <cell column="저장">암호화</cell>
              </row>
              <row index="2">
                <cell column="필드">성별</cell>
                <cell column="타입">radio/select</cell>
                <cell column="필수">예</cell>
                <cell column="유효성">`male`, `female`, `non_binary`, `no_answer`</cell>
                <cell column="저장">통계용 코드 + 암호화 원본</cell>
              </row>
              <row index="3">
                <cell column="필드">나이</cell>
                <cell column="타입">number</cell>
                <cell column="필수">예</cell>
                <cell column="유효성">1~120 정수</cell>
                <cell column="저장">통계용 연령대 + 암호화 원본</cell>
              </row>
              <row index="4">
                <cell column="필드">국적</cell>
                <cell column="타입">select searchable</cell>
                <cell column="필수">예</cell>
                <cell column="유효성">ISO 3166-1 alpha-2 코드</cell>
                <cell column="저장">통계용 코드 + 암호화 원본</cell>
              </row>
              <row index="5">
                <cell column="필드">개인정보 동의</cell>
                <cell column="타입">checkbox</cell>
                <cell column="필수">예</cell>
                <cell column="유효성">체크 필수</cell>
                <cell column="저장">동의 시각 저장</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.5.2" title="4.5.2 동의 항목">
          <table sequence="21">
            <columns>
              <column index="1" name="항목" />
              <column index="2" name="필수" />
              <column index="3" name="내용" />
            </columns>
            <rows>
              <row index="1">
                <cell column="항목">개인정보 수집 및 이용 동의</cell>
                <cell column="필수">예</cell>
                <cell column="내용">설문 결과 제공, 통계 분석, 관리 목적</cell>
              </row>
              <row index="2">
                <cell column="항목">개인정보 보관 기간 동의</cell>
                <cell column="필수">예</cell>
                <cell column="내용">기본 1년, 관리자 설정 가능</cell>
              </row>
              <row index="3">
                <cell column="항목">민감정보 미수집 안내 확인</cell>
                <cell column="필수">예</cell>
                <cell column="내용">종교적 신념 자체를 판정하지 않으며 설문 참여 결과만 저장</cell>
              </row>
              <row index="4">
                <cell column="항목">마케팅 수신 동의</cell>
                <cell column="필수">아니오</cell>
                <cell column="내용">기본 미사용. 필요 시 별도 기능으로 분리</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.5.3" title="4.5.3 오류 메시지">
          <table sequence="22">
            <columns>
              <column index="1" name="조건" />
              <column index="2" name="메시지" />
            </columns>
            <rows>
              <row index="1">
                <cell column="조건">이름 비어 있음</cell>
                <cell column="메시지">`이름을 입력해 주세요.`</cell>
              </row>
              <row index="2">
                <cell column="조건">성별 미선택</cell>
                <cell column="메시지">`성별을 선택해 주세요.`</cell>
              </row>
              <row index="3">
                <cell column="조건">나이 비어 있음</cell>
                <cell column="메시지">`나이를 입력해 주세요.`</cell>
              </row>
              <row index="4">
                <cell column="조건">나이 범위 오류</cell>
                <cell column="메시지">`나이는 1~120 사이 숫자로 입력해 주세요.`</cell>
              </row>
              <row index="5">
                <cell column="조건">국적 미선택</cell>
                <cell column="메시지">`국적을 선택해 주세요.`</cell>
              </row>
              <row index="6">
                <cell column="조건">필수 동의 누락</cell>
                <cell column="메시지">`필수 동의 항목을 확인해 주세요.`</cell>
              </row>
            </rows>
          </table>
        </section>
      </section>
      <section level="3" id="4.6" title="4.6 설문 진행 화면">
        <section level="4" id="4.6.1" title="4.6.1 설문 단계 구조">
          <paragraph>각 문항은 2개 하위 화면으로 구성한다.</paragraph>
          <table sequence="23">
            <columns>
              <column index="1" name="하위 화면" />
              <column index="2" name="목적" />
              <column index="3" name="표시 내용" />
            </columns>
            <rows>
              <row index="1">
                <cell column="하위 화면">전각 설명 화면</cell>
                <cell column="목적">현재 위치와 의미 안내</cell>
                <cell column="표시 내용">전각명, 전각 이미지, 설명, 지도 이미지, `질문 보기` 버튼</cell>
              </row>
              <row index="2">
                <cell column="하위 화면">질문 화면</cell>
                <cell column="목적">응답 수집</cell>
                <cell column="표시 내용">질문 제목, 질문 문장, 5개 선택지</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.6.2" title="4.6.2 공통 진행 표시">
          <table sequence="24">
            <columns>
              <column index="1" name="요소" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="요소">진행 텍스트</cell>
                <cell column="규격">우상단 `현재문항/전체문항`, 예: `4/30`</cell>
              </row>
              <row index="2">
                <cell column="요소">진행 바 높이</cell>
                <cell column="규격">10px</cell>
              </row>
              <row index="3">
                <cell column="요소">진행 바 radius</cell>
                <cell column="규격">999px</cell>
              </row>
              <row index="4">
                <cell column="요소">진행 바 배경</cell>
                <cell column="규격">`#E8E5DC`</cell>
              </row>
              <row index="5">
                <cell column="요소">진행 바 채움</cell>
                <cell column="규격">`#4F5632`</cell>
              </row>
              <row index="6">
                <cell column="요소">진행률 계산</cell>
                <cell column="규격">`answeredQuestionCount / totalQuestionCount * 100`</cell>
              </row>
              <row index="7">
                <cell column="요소">접근성</cell>
                <cell column="규격">`role=&quot;progressbar&quot;`, `aria-valuenow`, `aria-valuemin=0`, `aria-valuemax=30`</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.6.3" title="4.6.3 전각 설명 화면">
          <table sequence="25">
            <columns>
              <column index="1" name="요소" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="요소">전각명</cell>
                <cell column="규격">18px, weight 700, 중앙 정렬</cell>
              </row>
              <row index="2">
                <cell column="요소">문항 번호</cell>
                <cell column="규격">32px, weight 700, 예: `Q2.`</cell>
              </row>
              <row index="3">
                <cell column="요소">전각 이미지</cell>
                <cell column="규격">100% 폭, aspect-ratio 16/10, radius 8px, object-fit cover</cell>
              </row>
              <row index="4">
                <cell column="요소">설명</cell>
                <cell column="규격">16px, line-height 26px, 중앙 정렬 또는 좌측 정렬 중 언어별 가독성 우선</cell>
              </row>
              <row index="5">
                <cell column="요소">지도 이미지</cell>
                <cell column="규격">100% 폭, aspect-ratio 4/3, radius 8px, `현재 위치` 마커 포함</cell>
              </row>
              <row index="6">
                <cell column="요소">CTA</cell>
                <cell column="규격">높이 56px, 라벨 `{전각명}의 질문`</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.6.4" title="4.6.4 질문 화면">
          <table sequence="26">
            <columns>
              <column index="1" name="요소" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="요소">질문 카테고리</cell>
                <cell column="규격">14px, color muted, 예: `일주문의 질문`</cell>
              </row>
              <row index="2">
                <cell column="요소">질문 문장</cell>
                <cell column="규격">22px, weight 700, line-height 30px</cell>
              </row>
              <row index="3">
                <cell column="요소">선택지 리스트</cell>
                <cell column="규격">질문 하단 24px, gap 12px</cell>
              </row>
              <row index="4">
                <cell column="요소">선택지 카드</cell>
                <cell column="규격">min-height 64px, padding 16px, radius 8px</cell>
              </row>
              <row index="5">
                <cell column="요소">선택지 텍스트</cell>
                <cell column="규격">16px, line-height 24px</cell>
              </row>
              <row index="6">
                <cell column="요소">선택 상태</cell>
                <cell column="규격">border `#4F5632` 2px, background `#F0F2E8`</cell>
              </row>
              <row index="7">
                <cell column="요소">선택 후 전환</cell>
                <cell column="규격">250ms 후 다음 전각 설명 화면으로 이동</cell>
              </row>
              <row index="8">
                <cell column="요소">수동 다음 버튼</cell>
                <cell column="규격">접근성 설정이 `reduced motion`이거나 자동 전환 실패 시 표시</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.6.5" title="4.6.5 뒤로가기 정책">
          <list sequence="27" type="unordered">
            <item>브라우저 뒤로가기로 이전 질문에 돌아갈 수 있다.</item>
            <item>이미 응답한 질문의 선택지를 변경하면 이후 결과 계산에 즉시 반영한다.</item>
            <item>마지막 제출 전까지 응답 수정 가능.</item>
            <item>결과 완료 후에는 응답 수정 불가. 다시 참여하려면 새 세션을 만든다.</item>
          </list>
        </section>
        <section level="4" id="4.6.6" title="4.6.6 임시 저장">
          <table sequence="28">
            <columns>
              <column index="1" name="항목" />
              <column index="2" name="기준" />
            </columns>
            <rows>
              <row index="1">
                <cell column="항목">저장 위치</cell>
                <cell column="기준">서버 제출 + 브라우저 `localStorage` 백업</cell>
              </row>
              <row index="2">
                <cell column="항목">저장 시점</cell>
                <cell column="기준">프로필 제출, 각 문항 응답 직후</cell>
              </row>
              <row index="3">
                <cell column="항목">복구 조건</cell>
                <cell column="기준">동일 브라우저에서 미완료 세션이 24시간 이내 존재</cell>
              </row>
              <row index="4">
                <cell column="항목">복구 UI</cell>
                <cell column="기준">`이전에 진행하던 설문이 있습니다. 이어서 진행하시겠습니까?` 모달</cell>
              </row>
              <row index="5">
                <cell column="항목">만료</cell>
                <cell column="기준">24시간 후 미완료 세션은 `abandoned` 처리</cell>
              </row>
            </rows>
          </table>
        </section>
      </section>
      <section level="3" id="4.7" title="4.7 결과 페이지">
        <section level="4" id="4.7.1" title="4.7.1 결과 계산 기준">
          <paragraph>기본 엔진은 `결과 유형별 누적 점수 방식`을 사용한다.</paragraph>
          <table sequence="29">
            <columns>
              <column index="1" name="항목" />
              <column index="2" name="규칙" />
            </columns>
            <rows>
              <row index="1">
                <cell column="항목">결과 유형 수</cell>
                <cell column="규칙">5~10개</cell>
              </row>
              <row index="2">
                <cell column="항목">선택지 배점</cell>
                <cell column="규칙">각 선택지는 결과 유형별 0~5점 부여 가능</cell>
              </row>
              <row index="3">
                <cell column="항목">합산</cell>
                <cell column="규칙">사용자가 선택한 모든 선택지의 유형별 점수 합계</cell>
              </row>
              <row index="4">
                <cell column="항목">1차 판정</cell>
                <cell column="규칙">총점이 가장 높은 결과 유형</cell>
              </row>
              <row index="5">
                <cell column="항목">동점 처리 1</cell>
                <cell column="규칙">최근 10개 문항에서 더 높은 점수를 얻은 유형</cell>
              </row>
              <row index="6">
                <cell column="항목">동점 처리 2</cell>
                <cell column="규칙">관리자 설정 `priority`가 낮은 숫자인 유형</cell>
              </row>
              <row index="7">
                <cell column="항목">계산 저장</cell>
                <cell column="규칙">결과 유형 코드, 유형별 총점 JSON, 완료 시각 저장</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.7.2" title="4.7.2 결과 화면 구성">
          <table sequence="30">
            <columns>
              <column index="1" name="영역" />
              <column index="2" name="규격" />
            </columns>
            <rows>
              <row index="1">
                <cell column="영역">결과 이미지</cell>
                <cell column="규격">100% 폭, aspect-ratio 1/1 또는 4/5, radius 8px</cell>
              </row>
              <row index="2">
                <cell column="영역">결과명</cell>
                <cell column="규격">28px, weight 800</cell>
              </row>
              <row index="3">
                <cell column="영역">한 줄 요약</cell>
                <cell column="규격">18px, weight 600</cell>
              </row>
              <row index="4">
                <cell column="영역">상세 설명</cell>
                <cell column="규격">16px, line-height 26px, 3~6문단</cell>
              </row>
              <row index="5">
                <cell column="영역">추천 동선/전각</cell>
                <cell column="규격">선택 항목, 최대 3개</cell>
              </row>
              <row index="6">
                <cell column="영역">공유 버튼</cell>
                <cell column="규격">카카오톡, X, 인스타그램/OS 공유, 링크 복사</cell>
              </row>
              <row index="7">
                <cell column="영역">다시 하기</cell>
                <cell column="규격">secondary 버튼</cell>
              </row>
              <row index="8">
                <cell column="영역">메인으로</cell>
                <cell column="규격">text 버튼</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.7.3" title="4.7.3 공유 정책">
          <table sequence="31">
            <columns>
              <column index="1" name="채널" />
              <column index="2" name="구현 방식" />
            </columns>
            <rows>
              <row index="1">
                <cell column="채널">카카오톡</cell>
                <cell column="구현 방식">Kakao JavaScript SDK 공유 템플릿 사용</cell>
              </row>
              <row index="2">
                <cell column="채널">X(트위터)</cell>
                <cell column="구현 방식">Web Intent URL 사용</cell>
              </row>
              <row index="3">
                <cell column="채널">인스타그램</cell>
                <cell column="구현 방식">모바일 웹 직접 게시 보장 불가. Web Share API, 결과 이미지 저장, 링크 복사 제공</cell>
              </row>
              <row index="4">
                <cell column="채널">링크 복사</cell>
                <cell column="구현 방식">Clipboard API 사용, 실패 시 URL 선택 모달 표시</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="4.7.4-og" title="4.7.4 OG 태그">
          <paragraph>공유 URL은 서버 렌더링으로 아래 태그를 출력해야 한다.</paragraph>
          <code_block sequence="32" language="html"><![CDATA[
<meta property="og:type" content="website" />
<meta property="og:title" content="{결과명} - 봉은사 Who am I" />
<meta property="og:description" content="{결과 한 줄 요약}" />
<meta property="og:image" content="{1200x630 공유 이미지 URL}" />
<meta property="og:url" content="{공유 URL}" />
<meta name="twitter:card" content="summary_large_image" />
]]></code_block>
        </section>
      </section>
      <section level="3" id="4.8" title="4.8 공개 오류 화면">
        <table sequence="33">
          <columns>
            <column index="1" name="상황" />
            <column index="2" name="화면/메시지" />
            <column index="3" name="CTA" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상황">잘못된 언어 코드</cell>
              <cell column="화면/메시지">기본 한국어로 이동</cell>
              <cell column="CTA">없음</cell>
            </row>
            <row index="2">
              <cell column="상황">결과 토큰 없음</cell>
              <cell column="화면/메시지">`결과를 찾을 수 없습니다.`</cell>
              <cell column="CTA">`처음으로`</cell>
            </row>
            <row index="3">
              <cell column="상황">네트워크 오류</cell>
              <cell column="화면/메시지">`연결이 불안정합니다. 다시 시도해 주세요.`</cell>
              <cell column="CTA">`재시도`</cell>
            </row>
            <row index="4">
              <cell column="상황">설문 비활성화</cell>
              <cell column="화면/메시지">`현재 설문을 준비 중입니다.`</cell>
              <cell column="CTA">`메인으로`</cell>
            </row>
            <row index="5">
              <cell column="상황">번역 누락</cell>
              <cell column="화면/메시지">한국어 fallback</cell>
              <cell column="CTA">관리자 알림 로그</cell>
            </row>
            <row index="6">
              <cell column="상황">이미지 로드 실패</cell>
              <cell column="화면/메시지">대체 이미지 + alt</cell>
              <cell column="CTA">자동 재시도 1회</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="5." title="5. 관리자 화면 상세 명세">
      <section level="3" id="5.1" title="5.1 관리자 공통 레이아웃">
        <table sequence="34">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">기본 폭</cell>
              <cell column="규격">1280px 기준</cell>
            </row>
            <row index="2">
              <cell column="항목">최소 지원 폭</cell>
              <cell column="규격">1024px, 태블릿 768px에서는 사이드바 접힘</cell>
            </row>
            <row index="3">
              <cell column="항목">사이드바</cell>
              <cell column="규격">240px, 접힘 시 64px</cell>
            </row>
            <row index="4">
              <cell column="항목">상단바</cell>
              <cell column="규격">64px, 현재 페이지명/계정/로그아웃</cell>
            </row>
            <row index="5">
              <cell column="항목">콘텐츠 패딩</cell>
              <cell column="규격">24px</cell>
            </row>
            <row index="6">
              <cell column="항목">테이블 행 높이</cell>
              <cell column="규격">52px</cell>
            </row>
            <row index="7">
              <cell column="항목">카드 radius</cell>
              <cell column="규격">8px</cell>
            </row>
            <row index="8">
              <cell column="항목">관리자 색상</cell>
              <cell column="규격">공개 페이지와 동일 토큰 사용, 데이터 영역은 중립색 비중 확대</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="5.2" title="5.2 로그인">
        <table sequence="35">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">필드</cell>
              <cell column="규격">이메일, 비밀번호</cell>
            </row>
            <row index="2">
              <cell column="항목">비밀번호 정책</cell>
              <cell column="규격">12자 이상, 영문/숫자/특수문자 중 2종 이상</cell>
            </row>
            <row index="3">
              <cell column="항목">실패 제한</cell>
              <cell column="규격">5회 실패 시 15분 잠금</cell>
            </row>
            <row index="4">
              <cell column="항목">세션 유지</cell>
              <cell column="규격">기본 8시간</cell>
            </row>
            <row index="5">
              <cell column="항목">2차 인증</cell>
              <cell column="규격">MVP 선택 사항, 운영 전 활성화 권장</cell>
            </row>
            <row index="6">
              <cell column="항목">오류 메시지</cell>
              <cell column="규격">`이메일 또는 비밀번호가 올바르지 않습니다.`</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="5.3" title="5.3 대시보드">
        <section level="4" id="5.3.1" title="5.3.1 상단 지표 카드">
          <table sequence="36">
            <columns>
              <column index="1" name="카드" />
              <column index="2" name="계산 기준" />
            </columns>
            <rows>
              <row index="1">
                <cell column="카드">오늘 참여자</cell>
                <cell column="계산 기준">오늘 00:00~현재 완료된 제출 수</cell>
              </row>
              <row index="2">
                <cell column="카드">누적 참여자</cell>
                <cell column="계산 기준">전체 완료 제출 수</cell>
              </row>
              <row index="3">
                <cell column="카드">완료율</cell>
                <cell column="계산 기준">완료 제출 / 시작 제출 * 100</cell>
              </row>
              <row index="4">
                <cell column="카드">평균 완료 시간</cell>
                <cell column="계산 기준">완료 시각 - 시작 시각 평균</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="5.3.2" title="5.3.2 차트">
          <table sequence="37">
            <columns>
              <column index="1" name="차트" />
              <column index="2" name="타입" />
              <column index="3" name="필터" />
            </columns>
            <rows>
              <row index="1">
                <cell column="차트">일자별 참여자</cell>
                <cell column="타입">line chart</cell>
                <cell column="필터">최근 7일/30일/90일</cell>
              </row>
              <row index="2">
                <cell column="차트">국적별 참여자</cell>
                <cell column="타입">horizontal bar</cell>
                <cell column="필터">상위 10개 + 기타</cell>
              </row>
              <row index="3">
                <cell column="차트">성별 분포</cell>
                <cell column="타입">donut 또는 bar</cell>
                <cell column="필터">전체/기간</cell>
              </row>
              <row index="4">
                <cell column="차트">나이대 분포</cell>
                <cell column="타입">bar</cell>
                <cell column="필터">10대 이하, 20대, 30대, 40대, 50대, 60대 이상</cell>
              </row>
              <row index="5">
                <cell column="차트">결과 유형 분포</cell>
                <cell column="타입">bar</cell>
                <cell column="필터">결과 유형별</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="5.3.3" title="5.3.3 차트 접근성">
          <list sequence="38" type="unordered">
            <item>모든 차트 하단에 동일 데이터를 표로 제공한다.</item>
            <item>색상만으로 구분하지 않고 라벨과 수치를 함께 표시한다.</item>
            <item>최소 대비 4.5:1을 만족하는 색상만 사용한다.</item>
          </list>
        </section>
      </section>
      <section level="3" id="5.4" title="5.4 바로가기 링크 관리">
        <table sequence="39">
          <columns>
            <column index="1" name="필드" />
            <column index="2" name="타입" />
            <column index="3" name="필수" />
            <column index="4" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="필드">링크 키</cell>
              <cell column="타입">text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">`self_tour`, `youtube` 등 내부 식별자</cell>
            </row>
            <row index="2">
              <cell column="필드">언어별 라벨</cell>
              <cell column="타입">text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">4개 국어 입력</cell>
            </row>
            <row index="3">
              <cell column="필드">URL</cell>
              <cell column="타입">url</cell>
              <cell column="필수">예</cell>
              <cell column="설명">내부 경로 또는 외부 URL</cell>
            </row>
            <row index="4">
              <cell column="필드">아이콘</cell>
              <cell column="타입">select</cell>
              <cell column="필수">예</cell>
              <cell column="설명">Lucide/Simple Icons 키</cell>
            </row>
            <row index="5">
              <cell column="필드">노출 여부</cell>
              <cell column="타입">switch</cell>
              <cell column="필수">예</cell>
              <cell column="설명">비노출 시 사용자 화면에서 숨김</cell>
            </row>
            <row index="6">
              <cell column="필드">순서</cell>
              <cell column="타입">integer/drag</cell>
              <cell column="필수">예</cell>
              <cell column="설명">낮은 숫자 우선</cell>
            </row>
            <row index="7">
              <cell column="필드">열기 방식</cell>
              <cell column="타입">select</cell>
              <cell column="필수">예</cell>
              <cell column="설명">`same_tab`, `new_tab`</cell>
            </row>
          </rows>
        </table>
        <section level="4" id="5.4.1" title="5.4.1 저장 검증">
          <list sequence="40" type="unordered">
            <item>외부 URL은 `https://`만 허용한다.</item>
            <item>내부 URL은 `/ko/tour` 같은 절대 경로만 허용한다.</item>
            <item>같은 언어 내 라벨은 1~32자.</item>
            <item>순서 중복 시 저장 시 자동 재정렬한다.</item>
          </list>
        </section>
      </section>
      <section level="3" id="5.5" title="5.5 문항 관리">
        <section level="4" id="5.5.1" title="5.5.1 목록">
          <table sequence="41">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="설명" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">순서</cell>
                <cell column="설명">1~30</cell>
              </row>
              <row index="2">
                <cell column="컬럼">전각명</cell>
                <cell column="설명">대표 한국어 전각명</cell>
              </row>
              <row index="3">
                <cell column="컬럼">질문 제목</cell>
                <cell column="설명">대표 한국어 질문명</cell>
              </row>
              <row index="4">
                <cell column="컬럼">번역 상태</cell>
                <cell column="설명">`완료`, `누락`, `검토 필요`</cell>
              </row>
              <row index="5">
                <cell column="컬럼">이미지 상태</cell>
                <cell column="설명">전각 이미지/지도 이미지 업로드 여부</cell>
              </row>
              <row index="6">
                <cell column="컬럼">배점 상태</cell>
                <cell column="설명">5개 선택지 모두 배점 입력 여부</cell>
              </row>
              <row index="7">
                <cell column="컬럼">공개 상태</cell>
                <cell column="설명">초안/공개</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="5.5.2" title="5.5.2 편집 폼">
          <table sequence="42">
            <columns>
              <column index="1" name="영역" />
              <column index="2" name="필드" />
            </columns>
            <rows>
              <row index="1">
                <cell column="영역">기본</cell>
                <cell column="필드">문항 순서, 공개 여부, 연결 전각</cell>
              </row>
              <row index="2">
                <cell column="영역">전각 콘텐츠</cell>
                <cell column="필드">언어별 전각명, 설명, 전각 이미지, 이미지 alt</cell>
              </row>
              <row index="3">
                <cell column="영역">지도</cell>
                <cell column="필드">지도 이미지, 현재 위치 라벨, 다음 이동 안내</cell>
              </row>
              <row index="4">
                <cell column="영역">질문</cell>
                <cell column="필드">언어별 질문 제목, 질문 문장</cell>
              </row>
              <row index="5">
                <cell column="영역">선택지</cell>
                <cell column="필드">5개 선택지의 언어별 텍스트</cell>
              </row>
              <row index="6">
                <cell column="영역">배점</cell>
                <cell column="필드">선택지별 결과 유형 점수 0~5</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="5.5.3" title="5.5.3 문항 저장 규칙">
          <list sequence="43" type="unordered">
            <item>공개 문항은 4개 국어 질문/선택지/전각 설명이 모두 있어야 한다.</item>
            <item>공개 문항은 선택지 5개가 모두 있어야 한다.</item>
            <item>공개 문항은 각 선택지에 최소 1개 결과 유형 점수가 1 이상이어야 한다.</item>
            <item>전각 이미지가 없으면 공개 저장 불가.</item>
            <item>지도 이미지가 없으면 공개 저장 불가.</item>
            <item>초안은 필수값 누락 허용. 사용자 화면에는 노출하지 않는다.</item>
          </list>
        </section>
      </section>
      <section level="3" id="5.6" title="5.6 결과 유형 관리">
        <table sequence="44">
          <columns>
            <column index="1" name="필드" />
            <column index="2" name="타입" />
            <column index="3" name="필수" />
            <column index="4" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="필드">코드</cell>
              <cell column="타입">text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">영문 대문자/숫자/언더스코어</cell>
            </row>
            <row index="2">
              <cell column="필드">우선순위</cell>
              <cell column="타입">number</cell>
              <cell column="필수">예</cell>
              <cell column="설명">동점 처리용</cell>
            </row>
            <row index="3">
              <cell column="필드">언어별 결과명</cell>
              <cell column="타입">text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">1~40자</cell>
            </row>
            <row index="4">
              <cell column="필드">언어별 한 줄 요약</cell>
              <cell column="타입">text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">1~80자</cell>
            </row>
            <row index="5">
              <cell column="필드">언어별 상세 설명</cell>
              <cell column="타입">rich text</cell>
              <cell column="필수">예</cell>
              <cell column="설명">300~1200자</cell>
            </row>
            <row index="6">
              <cell column="필드">결과 이미지</cell>
              <cell column="타입">image</cell>
              <cell column="필수">예</cell>
              <cell column="설명">1:1 또는 4:5</cell>
            </row>
            <row index="7">
              <cell column="필드">공유 이미지</cell>
              <cell column="타입">image</cell>
              <cell column="필수">예</cell>
              <cell column="설명">1200x630</cell>
            </row>
            <row index="8">
              <cell column="필드">추천 전각</cell>
              <cell column="타입">relation</cell>
              <cell column="필수">아니오</cell>
              <cell column="설명">최대 3개</cell>
            </row>
            <row index="9">
              <cell column="필드">공개 여부</cell>
              <cell column="타입">switch</cell>
              <cell column="필수">예</cell>
              <cell column="설명">비공개는 계산 대상 제외</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="5.7" title="5.7 참여 데이터 관리">
        <section level="4" id="5.7.1" title="5.7.1 목록 필터">
          <table sequence="45">
            <columns>
              <column index="1" name="필터" />
              <column index="2" name="옵션" />
            </columns>
            <rows>
              <row index="1">
                <cell column="필터">기간</cell>
                <cell column="옵션">오늘, 7일, 30일, 사용자 지정</cell>
              </row>
              <row index="2">
                <cell column="필터">언어</cell>
                <cell column="옵션">전체, ko, en, zh-CN, ja</cell>
              </row>
              <row index="3">
                <cell column="필터">국적</cell>
                <cell column="옵션">국가 선택</cell>
              </row>
              <row index="4">
                <cell column="필터">성별</cell>
                <cell column="옵션">전체, 남성, 여성, 논바이너리, 응답 안 함</cell>
              </row>
              <row index="5">
                <cell column="필터">나이대</cell>
                <cell column="옵션">전체, 10대 이하, 20대, 30대, 40대, 50대, 60대 이상</cell>
              </row>
              <row index="6">
                <cell column="필터">결과 유형</cell>
                <cell column="옵션">전체 또는 유형 선택</cell>
              </row>
              <row index="7">
                <cell column="필터">완료 상태</cell>
                <cell column="옵션">시작, 진행 중, 완료, 중단</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="5.7.2" title="5.7.2 개인정보 표시 정책">
          <list sequence="46" type="unordered">
            <item>목록 기본 상태에서는 이름을 마스킹한다. 예: `김*수`, `A***`</item>
            <item>상세 보기는 `개인정보 조회` 권한이 있는 관리자만 가능하다.</item>
            <item>개인정보 상세 조회 시 audit log에 관리자 ID, 조회 시각, 제출 ID를 기록한다.</item>
          </list>
        </section>
        <section level="4" id="5.7.3" title="5.7.3 엑셀 다운로드">
          <table sequence="47">
            <columns>
              <column index="1" name="항목" />
              <column index="2" name="기준" />
            </columns>
            <rows>
              <row index="1">
                <cell column="항목">파일 형식</cell>
                <cell column="기준">`.xlsx`</cell>
              </row>
              <row index="2">
                <cell column="항목">파일명</cell>
                <cell column="기준">`bongeunsa-tour-submissions-YYYYMMDD-HHmm.xlsx`</cell>
              </row>
              <row index="3">
                <cell column="항목">최대 건수</cell>
                <cell column="기준">1회 50,000건</cell>
              </row>
              <row index="4">
                <cell column="항목">비밀번호</cell>
                <cell column="기준">다운로드 파일 암호화 또는 관리자 재인증 중 하나 필수</cell>
              </row>
              <row index="5">
                <cell column="항목">컬럼</cell>
                <cell column="기준">제출 ID, 완료 시각, 언어, 이름, 성별, 나이, 국적, 결과 유형, 문항별 선택지</cell>
              </row>
              <row index="6">
                <cell column="항목">권한</cell>
                <cell column="기준">분석가 이상, 개인정보 포함 다운로드는 최고 관리자만</cell>
              </row>
            </rows>
          </table>
        </section>
      </section>
      <section level="3" id="5.8" title="5.8 미디어 관리">
        <table sequence="48">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">허용 형식</cell>
              <cell column="규격">jpg, png, webp, svg</cell>
            </row>
            <row index="2">
              <cell column="항목">전각 이미지 권장</cell>
              <cell column="규격">1600 x 1000px 이상, WebP 변환</cell>
            </row>
            <row index="3">
              <cell column="항목">지도 이미지 권장</cell>
              <cell column="규격">1200 x 900px 이상</cell>
            </row>
            <row index="4">
              <cell column="항목">결과 이미지 권장</cell>
              <cell column="규격">1200 x 1200px 또는 1200 x 1500px</cell>
            </row>
            <row index="5">
              <cell column="항목">공유 이미지 권장</cell>
              <cell column="규격">1200 x 630px</cell>
            </row>
            <row index="6">
              <cell column="항목">최대 용량</cell>
              <cell column="규격">원본 10MB, 서비스 변환본 500KB 이하 권장</cell>
            </row>
            <row index="7">
              <cell column="항목">alt 필수</cell>
              <cell column="규격">공개 화면 노출 이미지는 언어별 alt 필수</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="5.9-qr" title="5.9 QR 관리">
        <table sequence="49">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">QR 대상</cell>
              <cell column="규격">언어 선택 메인 또는 특정 언어 메인</cell>
            </row>
            <row index="2">
              <cell column="항목">기본 URL</cell>
              <cell column="규격">운영 도메인 `/:locale`</cell>
            </row>
            <row index="3">
              <cell column="항목">추적 파라미터</cell>
              <cell column="규격">`utm_source=leaflet&amp;utm_medium=qr&amp;utm_campaign=temple_guide`</cell>
            </row>
            <row index="4">
              <cell column="항목">오류 정정</cell>
              <cell column="규격">QR Error Correction Level `H`</cell>
            </row>
            <row index="5">
              <cell column="항목">quiet zone</cell>
              <cell column="규격">최소 4 modules</cell>
            </row>
            <row index="6">
              <cell column="항목">인쇄 권장 크기</cell>
              <cell column="규격">최소 25mm x 25mm, 권장 35mm x 35mm 이상</cell>
            </row>
            <row index="7">
              <cell column="항목">제공 형식</cell>
              <cell column="규격">SVG, PNG 300dpi, PDF</cell>
            </row>
            <row index="8">
              <cell column="항목">파일명</cell>
              <cell column="규격">`bongeunsa-qr-{locale}-{YYYYMMDD}.svg/png/pdf`</cell>
            </row>
            <row index="9">
              <cell column="항목">검수</cell>
              <cell column="규격">iOS 기본 카메라, Android 기본 카메라, 카카오톡 QR 스캐너로 테스트</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="6." title="6. 디자인 시스템">
      <section level="3" id="6.1" title="6.1 컬러 토큰">
        <table sequence="50">
          <columns>
            <column index="1" name="토큰" />
            <column index="2" name="HEX" />
            <column index="3" name="용도" />
          </columns>
          <rows>
            <row index="1">
              <cell column="토큰">`--color-bg-paper`</cell>
              <cell column="HEX">`#FAF8F2`</cell>
              <cell column="용도">공개 페이지 배경</cell>
            </row>
            <row index="2">
              <cell column="토큰">`--color-bg-surface`</cell>
              <cell column="HEX">`#FFFFFF`</cell>
              <cell column="용도">카드, 입력창, 관리자 패널</cell>
            </row>
            <row index="3">
              <cell column="토큰">`--color-text-primary`</cell>
              <cell column="HEX">`#1F2520`</cell>
              <cell column="용도">본문/제목 기본 텍스트</cell>
            </row>
            <row index="4">
              <cell column="토큰">`--color-text-secondary`</cell>
              <cell column="HEX">`#586052`</cell>
              <cell column="용도">보조 텍스트</cell>
            </row>
            <row index="5">
              <cell column="토큰">`--color-text-muted`</cell>
              <cell column="HEX">`#7A7F73`</cell>
              <cell column="용도">캡션/플레이스홀더</cell>
            </row>
            <row index="6">
              <cell column="토큰">`--color-border`</cell>
              <cell column="HEX">`#D9D6CC`</cell>
              <cell column="용도">기본 테두리</cell>
            </row>
            <row index="7">
              <cell column="토큰">`--color-primary`</cell>
              <cell column="HEX">`#4F5632`</cell>
              <cell column="용도">주요 CTA, 진행 바</cell>
            </row>
            <row index="8">
              <cell column="토큰">`--color-primary-hover`</cell>
              <cell column="HEX">`#3F4628`</cell>
              <cell column="용도">CTA hover/pressed</cell>
            </row>
            <row index="9">
              <cell column="토큰">`--color-primary-soft`</cell>
              <cell column="HEX">`#F0F2E8`</cell>
              <cell column="용도">선택 배경</cell>
            </row>
            <row index="10">
              <cell column="토큰">`--color-dancheong-red`</cell>
              <cell column="HEX">`#A5361D`</cell>
              <cell column="용도">강조, 오류 외 주의 배지</cell>
            </row>
            <row index="11">
              <cell column="토큰">`--color-lotus-gold`</cell>
              <cell column="HEX">`#C89B3C`</cell>
              <cell column="용도">결과/하이라이트</cell>
            </row>
            <row index="12">
              <cell column="토큰">`--color-teal`</cell>
              <cell column="HEX">`#2C7A7B`</cell>
              <cell column="용도">정보, 링크 보조 강조</cell>
            </row>
            <row index="13">
              <cell column="토큰">`--color-success`</cell>
              <cell column="HEX">`#247A4D`</cell>
              <cell column="용도">성공</cell>
            </row>
            <row index="14">
              <cell column="토큰">`--color-warning`</cell>
              <cell column="HEX">`#B7791F`</cell>
              <cell column="용도">경고</cell>
            </row>
            <row index="15">
              <cell column="토큰">`--color-error`</cell>
              <cell column="HEX">`#B42318`</cell>
              <cell column="용도">오류</cell>
            </row>
            <row index="16">
              <cell column="토큰">`--color-info`</cell>
              <cell column="HEX">`#2563EB`</cell>
              <cell column="용도">정보</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="6.2" title="6.2 컬러 사용 규칙">
        <list sequence="51" type="unordered">
          <item>주요 CTA는 항상 `--color-primary`를 사용한다.</item>
          <item>오류는 `--color-error`만 사용한다. 단청 빨강은 오류가 아니라 브랜드 강조에만 사용한다.</item>
          <item>한 화면에서 강조색은 최대 2개만 사용한다.</item>
          <item>일반 본문 텍스트 대비는 4.5:1 이상이어야 한다.</item>
          <item>비활성 버튼은 배경 `#E8E5DC`, 텍스트 `#8E9187`을 사용한다.</item>
        </list>
      </section>
      <section level="3" id="6.3" title="6.3 폰트 체계">
        <table sequence="52">
          <columns>
            <column index="1" name="언어" />
            <column index="2" name="1순위" />
            <column index="3" name="fallback" />
          </columns>
          <rows>
            <row index="1">
              <cell column="언어">ko</cell>
              <cell column="1순위">`Noto Sans KR`</cell>
              <cell column="fallback">`Pretendard`, `Apple SD Gothic Neo`, sans-serif</cell>
            </row>
            <row index="2">
              <cell column="언어">en</cell>
              <cell column="1순위">`Inter`</cell>
              <cell column="fallback">`Arial`, sans-serif</cell>
            </row>
            <row index="3">
              <cell column="언어">zh-CN</cell>
              <cell column="1순위">`Noto Sans SC`</cell>
              <cell column="fallback">`PingFang SC`, `Microsoft YaHei`, sans-serif</cell>
            </row>
            <row index="4">
              <cell column="언어">ja</cell>
              <cell column="1순위">`Noto Sans JP`</cell>
              <cell column="fallback">`Hiragino Sans`, `Yu Gothic`, sans-serif</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="6.4" title="6.4 타입 스케일">
        <table sequence="53">
          <columns>
            <column index="1" name="토큰" />
            <column index="2" name="크기" />
            <column index="3" name="line-height" />
            <column index="4" name="weight" />
            <column index="5" name="용도" />
          </columns>
          <rows>
            <row index="1">
              <cell column="토큰">`text-xs`</cell>
              <cell column="크기">12px</cell>
              <cell column="line-height">16px</cell>
              <cell column="weight">400/600</cell>
              <cell column="용도">캡션, 테이블 보조</cell>
            </row>
            <row index="2">
              <cell column="토큰">`text-sm`</cell>
              <cell column="크기">14px</cell>
              <cell column="line-height">20px</cell>
              <cell column="weight">400/600</cell>
              <cell column="용도">보조 텍스트, 라벨</cell>
            </row>
            <row index="3">
              <cell column="토큰">`text-md`</cell>
              <cell column="크기">16px</cell>
              <cell column="line-height">24px</cell>
              <cell column="weight">400/600</cell>
              <cell column="용도">본문, 입력값</cell>
            </row>
            <row index="4">
              <cell column="토큰">`text-lg`</cell>
              <cell column="크기">18px</cell>
              <cell column="line-height">26px</cell>
              <cell column="weight">600/700</cell>
              <cell column="용도">카드 제목</cell>
            </row>
            <row index="5">
              <cell column="토큰">`text-xl`</cell>
              <cell column="크기">20px</cell>
              <cell column="line-height">28px</cell>
              <cell column="weight">700</cell>
              <cell column="용도">섹션 제목</cell>
            </row>
            <row index="6">
              <cell column="토큰">`text-2xl`</cell>
              <cell column="크기">24px</cell>
              <cell column="line-height">32px</cell>
              <cell column="weight">700</cell>
              <cell column="용도">메인 페이지 제목</cell>
            </row>
            <row index="7">
              <cell column="토큰">`text-3xl`</cell>
              <cell column="크기">28px</cell>
              <cell column="line-height">36px</cell>
              <cell column="weight">800</cell>
              <cell column="용도">결과명/투어 제목</cell>
            </row>
            <row index="8">
              <cell column="토큰">`text-display`</cell>
              <cell column="크기">32px</cell>
              <cell column="line-height">40px</cell>
              <cell column="weight">800</cell>
              <cell column="용도">공개 화면 핵심 제목</cell>
            </row>
          </rows>
        </table>
        <paragraph>규칙:</paragraph>
        <list sequence="54" type="unordered">
          <item>viewport 폭에 따라 폰트 크기를 자동 확대/축소하지 않는다.</item>
          <item>letter-spacing은 기본 `0`으로 둔다.</item>
          <item>영문 대문자 버튼 라벨만 `0.02em`까지 허용한다.</item>
          <item>중국어/일본어 문장은 줄 높이를 최소 1.6으로 둔다.</item>
        </list>
      </section>
      <section level="3" id="6.5" title="6.5 간격 토큰">
        <table sequence="55">
          <columns>
            <column index="1" name="토큰" />
            <column index="2" name="값" />
            <column index="3" name="사용" />
          </columns>
          <rows>
            <row index="1">
              <cell column="토큰">`space-1`</cell>
              <cell column="값">4px</cell>
              <cell column="사용">아이콘 내부 간격</cell>
            </row>
            <row index="2">
              <cell column="토큰">`space-2`</cell>
              <cell column="값">8px</cell>
              <cell column="사용">작은 요소 간격</cell>
            </row>
            <row index="3">
              <cell column="토큰">`space-3`</cell>
              <cell column="값">12px</cell>
              <cell column="사용">버튼/리스트 간격</cell>
            </row>
            <row index="4">
              <cell column="토큰">`space-4`</cell>
              <cell column="값">16px</cell>
              <cell column="사용">카드 내부 최소 패딩</cell>
            </row>
            <row index="5">
              <cell column="토큰">`space-5`</cell>
              <cell column="값">20px</cell>
              <cell column="사용">모바일 기본 좌우 패딩</cell>
            </row>
            <row index="6">
              <cell column="토큰">`space-6`</cell>
              <cell column="값">24px</cell>
              <cell column="사용">섹션 간격</cell>
            </row>
            <row index="7">
              <cell column="토큰">`space-8`</cell>
              <cell column="값">32px</cell>
              <cell column="사용">큰 섹션 간격</cell>
            </row>
            <row index="8">
              <cell column="토큰">`space-10`</cell>
              <cell column="값">40px</cell>
              <cell column="사용">화면 상단 주요 간격</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="6.6" title="6.6 라운드와 그림자">
        <table sequence="56">
          <columns>
            <column index="1" name="토큰" />
            <column index="2" name="값" />
            <column index="3" name="사용" />
          </columns>
          <rows>
            <row index="1">
              <cell column="토큰">`radius-sm`</cell>
              <cell column="값">4px</cell>
              <cell column="사용">배지, 작은 입력</cell>
            </row>
            <row index="2">
              <cell column="토큰">`radius-md`</cell>
              <cell column="값">8px</cell>
              <cell column="사용">카드, 버튼, 모달</cell>
            </row>
            <row index="3">
              <cell column="토큰">`radius-pill`</cell>
              <cell column="값">999px</cell>
              <cell column="사용">진행 바, 세그먼트 내부</cell>
            </row>
            <row index="4">
              <cell column="토큰">`shadow-sm`</cell>
              <cell column="값">`0 1px 2px rgba(31,37,32,0.08)`</cell>
              <cell column="사용">입력/작은 카드</cell>
            </row>
            <row index="5">
              <cell column="토큰">`shadow-md`</cell>
              <cell column="값">`0 8px 20px rgba(31,37,32,0.12)`</cell>
              <cell column="사용">CTA, 모달</cell>
            </row>
          </rows>
        </table>
        <paragraph>규칙:</paragraph>
        <list sequence="57" type="unordered">
          <item>일반 카드 radius는 8px을 초과하지 않는다.</item>
          <item>공개 화면의 CTA는 `shadow-md`를 사용할 수 있다.</item>
          <item>관리자 테이블/폼은 그림자를 최소화하고 테두리 중심으로 구분한다.</item>
        </list>
      </section>
    </section>
    <section level="2" id="7." title="7. 공통 컴포넌트 규격">
      <section level="3" id="7.1" title="7.1 버튼">
        <table sequence="58">
          <columns>
            <column index="1" name="Variant" />
            <column index="2" name="배경" />
            <column index="3" name="텍스트" />
            <column index="4" name="테두리" />
            <column index="5" name="용도" />
          </columns>
          <rows>
            <row index="1">
              <cell column="Variant">primary</cell>
              <cell column="배경">`#4F5632`</cell>
              <cell column="텍스트">`#FFFFFF`</cell>
              <cell column="테두리">없음</cell>
              <cell column="용도">주요 다음/저장</cell>
            </row>
            <row index="2">
              <cell column="Variant">secondary</cell>
              <cell column="배경">`#FFFFFF`</cell>
              <cell column="텍스트">`#1F2520`</cell>
              <cell column="테두리">`#D9D6CC`</cell>
              <cell column="용도">보조 액션</cell>
            </row>
            <row index="3">
              <cell column="Variant">ghost</cell>
              <cell column="배경">transparent</cell>
              <cell column="텍스트">`#4F5632`</cell>
              <cell column="테두리">없음</cell>
              <cell column="용도">메인으로, 취소</cell>
            </row>
            <row index="4">
              <cell column="Variant">destructive</cell>
              <cell column="배경">`#B42318`</cell>
              <cell column="텍스트">`#FFFFFF`</cell>
              <cell column="테두리">없음</cell>
              <cell column="용도">삭제</cell>
            </row>
            <row index="5">
              <cell column="Variant">disabled</cell>
              <cell column="배경">`#E8E5DC`</cell>
              <cell column="텍스트">`#8E9187`</cell>
              <cell column="테두리">없음</cell>
              <cell column="용도">비활성</cell>
            </row>
          </rows>
        </table>
        <paragraph>규격:</paragraph>
        <list sequence="59" type="unordered">
          <item>높이: 48px 기본, 공개 주요 CTA 56px.</item>
          <item>좌우 패딩: 16px 이상.</item>
          <item>아이콘: 20px, 텍스트와 8px 간격.</item>
          <item>터치 영역: 최소 44 x 44px.</item>
          <item>로딩 상태: 스피너 16px + 라벨 유지. 중복 제출 방지를 위해 disabled 처리.</item>
          <item>focus: `outline: 3px solid rgba(79,86,50,0.35)`, `outline-offset: 2px`.</item>
        </list>
      </section>
      <section level="3" id="7.2" title="7.2 카드">
        <table sequence="60">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">배경</cell>
              <cell column="규격">`#FFFFFF`</cell>
            </row>
            <row index="2">
              <cell column="항목">테두리</cell>
              <cell column="규격">`1px solid #D9D6CC`</cell>
            </row>
            <row index="3">
              <cell column="항목">radius</cell>
              <cell column="규격">8px</cell>
            </row>
            <row index="4">
              <cell column="항목">padding</cell>
              <cell column="규격">모바일 16~20px, 관리자 20~24px</cell>
            </row>
            <row index="5">
              <cell column="항목">제목 간격</cell>
              <cell column="규격">제목과 본문 사이 8px</cell>
            </row>
            <row index="6">
              <cell column="항목">금지</cell>
              <cell column="규격">카드 안에 장식용 중첩 카드 배치 금지</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.3" title="7.3 입력창">
        <table sequence="61">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">높이</cell>
              <cell column="규격">48px</cell>
            </row>
            <row index="2">
              <cell column="항목">border</cell>
              <cell column="규격">`1px solid #D9D6CC`</cell>
            </row>
            <row index="3">
              <cell column="항목">radius</cell>
              <cell column="규격">8px</cell>
            </row>
            <row index="4">
              <cell column="항목">padding</cell>
              <cell column="규격">0 14px</cell>
            </row>
            <row index="5">
              <cell column="항목">label</cell>
              <cell column="규격">입력창 위 14px/20px, weight 600</cell>
            </row>
            <row index="6">
              <cell column="항목">helper</cell>
              <cell column="규격">입력창 아래 12px/16px</cell>
            </row>
            <row index="7">
              <cell column="항목">오류</cell>
              <cell column="규격">border `#B42318`, 오류 문구 즉시 아래 표시</cell>
            </row>
            <row index="8">
              <cell column="항목">focus</cell>
              <cell column="규격">border `#4F5632`, outline 표시</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.4" title="7.4 선택지 카드">
        <table sequence="62">
          <columns>
            <column index="1" name="상태" />
            <column index="2" name="스타일" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상태">기본</cell>
              <cell column="스타일">흰 배경, `#D9D6CC` 테두리</cell>
            </row>
            <row index="2">
              <cell column="상태">hover</cell>
              <cell column="스타일">배경 `#FAF8F2`, 테두리 `#B9B59F`</cell>
            </row>
            <row index="3">
              <cell column="상태">selected</cell>
              <cell column="스타일">배경 `#F0F2E8`, 테두리 `#4F5632` 2px</cell>
            </row>
            <row index="4">
              <cell column="상태">disabled</cell>
              <cell column="스타일">opacity 0.5, pointer-events none</cell>
            </row>
            <row index="5">
              <cell column="상태">error</cell>
              <cell column="스타일">테두리 `#B42318`, 오류 문구 표시</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.5" title="7.5 모달">
        <table sequence="63">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">overlay</cell>
              <cell column="규격">`rgba(31,37,32,0.48)`</cell>
            </row>
            <row index="2">
              <cell column="항목">width</cell>
              <cell column="규격">모바일 calc(100% - 32px), 최대 420px</cell>
            </row>
            <row index="3">
              <cell column="항목">radius</cell>
              <cell column="규격">8px</cell>
            </row>
            <row index="4">
              <cell column="항목">padding</cell>
              <cell column="규격">24px</cell>
            </row>
            <row index="5">
              <cell column="항목">닫기</cell>
              <cell column="규격">우상단 44 x 44px icon button</cell>
            </row>
            <row index="6">
              <cell column="항목">키보드</cell>
              <cell column="규격">`Esc` 닫기, focus trap 적용</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.6" title="7.6 토스트">
        <table sequence="64">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">위치</cell>
              <cell column="규격">모바일 하단 24px, 관리자 우상단 24px</cell>
            </row>
            <row index="2">
              <cell column="항목">표시 시간</cell>
              <cell column="규격">성공 3000ms, 오류 5000ms</cell>
            </row>
            <row index="3">
              <cell column="항목">최대 폭</cell>
              <cell column="규격">모바일 calc(100% - 32px), 데스크톱 360px</cell>
            </row>
            <row index="4">
              <cell column="항목">상태</cell>
              <cell column="규격">success, error, warning, info</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.7" title="7.7 테이블">
        <table sequence="65">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="규격" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">헤더 높이</cell>
              <cell column="규격">44px</cell>
            </row>
            <row index="2">
              <cell column="항목">행 높이</cell>
              <cell column="규격">52px</cell>
            </row>
            <row index="3">
              <cell column="항목">폰트</cell>
              <cell column="규격">14px</cell>
            </row>
            <row index="4">
              <cell column="항목">정렬</cell>
              <cell column="규격">텍스트 좌측, 숫자 우측, 상태 중앙</cell>
            </row>
            <row index="5">
              <cell column="항목">빈 상태</cell>
              <cell column="규격">아이콘 없이 제목+설명+CTA</cell>
            </row>
            <row index="6">
              <cell column="항목">페이지네이션</cell>
              <cell column="규격">기본 20개, 옵션 50/100</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="7.8" title="7.8 로딩 컴포넌트">
        <table sequence="66">
          <columns>
            <column index="1" name="상황" />
            <column index="2" name="표시" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상황">첫 페이지 로딩</cell>
              <cell column="표시">skeleton 3개 이하</cell>
            </row>
            <row index="2">
              <cell column="상황">설문 다음 단계</cell>
              <cell column="표시">버튼 로딩 또는 200ms 이하 전환</cell>
            </row>
            <row index="3">
              <cell column="상황">관리자 테이블</cell>
              <cell column="표시">row skeleton</cell>
            </row>
            <row index="4">
              <cell column="상황">이미지</cell>
              <cell column="표시">고정 비율 placeholder</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="8." title="8. 반응형 기준">
      <section level="3" id="8.1" title="8.1 브레이크포인트">
        <table sequence="67">
          <columns>
            <column index="1" name="이름" />
            <column index="2" name="폭" />
            <column index="3" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="이름">`xs`</cell>
              <cell column="폭">360px</cell>
              <cell column="기준">최소 모바일</cell>
            </row>
            <row index="2">
              <cell column="이름">`sm`</cell>
              <cell column="폭">390px</cell>
              <cell column="기준">iPhone 기준</cell>
            </row>
            <row index="3">
              <cell column="이름">`md`</cell>
              <cell column="폭">480px</cell>
              <cell column="기준">공개 모바일 캔버스 최대</cell>
            </row>
            <row index="4">
              <cell column="이름">`tablet`</cell>
              <cell column="폭">768px</cell>
              <cell column="기준">관리자 태블릿</cell>
            </row>
            <row index="5">
              <cell column="이름">`desktop`</cell>
              <cell column="폭">1024px</cell>
              <cell column="기준">관리자 기본</cell>
            </row>
            <row index="6">
              <cell column="이름">`wide`</cell>
              <cell column="폭">1280px</cell>
              <cell column="기준">관리자 최적</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="8.2" title="8.2 공개 화면 반응형">
        <list sequence="68" type="unordered">
          <item>480px 이하: 화면 전체 폭 사용.</item>
          <item>481px 이상: 480px 캔버스를 중앙에 고정하고 바깥 배경은 `--color-bg-paper`.</item>
          <item>모든 버튼/입력창은 360px 폭에서 텍스트가 잘리지 않아야 한다.</item>
          <item>긴 다국어 텍스트는 줄바꿈 허용, 버튼 라벨은 최대 2줄까지 허용한다.</item>
        </list>
      </section>
      <section level="3" id="8.3" title="8.3 관리자 화면 반응형">
        <list sequence="69" type="unordered">
          <item>1280px 이상: 사이드바 고정, 콘텐츠 2~4열 카드 가능.</item>
          <item>1024~1279px: 사이드바 고정, 차트 2열.</item>
          <item>768~1023px: 사이드바 접힘, 차트 1열.</item>
          <item>767px 이하: 관리자 사용은 허용하되 데이터 테이블은 카드형 리스트로 전환.</item>
        </list>
      </section>
    </section>
    <section level="2" id="9." title="9. 접근성 원칙">
      <section level="3" id="9.1" title="9.1 기준">
        <list sequence="70" type="unordered">
          <item>WCAG 2.2 AA 수준을 목표로 한다.</item>
          <item>키보드만으로 공개/관리자 주요 기능을 모두 사용할 수 있어야 한다.</item>
          <item>색상만으로 상태를 전달하지 않는다.</item>
        </list>
      </section>
      <section level="3" id="9.2" title="9.2 필수 구현">
        <table sequence="71">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">HTML lang</cell>
              <cell column="기준">현재 언어에 맞게 `ko`, `en`, `zh-CN`, `ja` 설정</cell>
            </row>
            <row index="2">
              <cell column="항목">제목 구조</cell>
              <cell column="기준">페이지당 `h1` 1개, 순차 heading 사용</cell>
            </row>
            <row index="3">
              <cell column="항목">이미지 alt</cell>
              <cell column="기준">의미 있는 이미지는 언어별 alt 필수</cell>
            </row>
            <row index="4">
              <cell column="항목">장식 이미지</cell>
              <cell column="기준">`alt=&quot;&quot;`</cell>
            </row>
            <row index="5">
              <cell column="항목">form label</cell>
              <cell column="기준">모든 입력에 visible label 연결</cell>
            </row>
            <row index="6">
              <cell column="항목">focus</cell>
              <cell column="기준">모든 interactive element에 visible focus</cell>
            </row>
            <row index="7">
              <cell column="항목">터치 영역</cell>
              <cell column="기준">최소 44 x 44px</cell>
            </row>
            <row index="8">
              <cell column="항목">motion</cell>
              <cell column="기준">`prefers-reduced-motion`이면 자동 전환/애니메이션 최소화</cell>
            </row>
            <row index="9">
              <cell column="항목">오류 안내</cell>
              <cell column="기준">입력 필드와 오류 문구를 `aria-describedby`로 연결</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="9.3" title="9.3 금지 사항">
        <list sequence="72" type="unordered">
          <item>버튼을 `div` 클릭 이벤트로 구현 금지. 실제 `button` 또는 `a` 사용.</item>
          <item>선택지를 색상만으로 구분 금지.</item>
          <item>진행률을 시각적 바만으로 제공 금지. 텍스트 `4/30` 병행.</item>
          <item>placeholder를 label 대체로 사용 금지.</item>
        </list>
      </section>
    </section>
    <section level="2" id="10." title="10. 애니메이션과 성능">
      <section level="3" id="10.1" title="10.1 전환 규칙">
        <table sequence="73">
          <columns>
            <column index="1" name="대상" />
            <column index="2" name="duration" />
            <column index="3" name="easing" />
            <column index="4" name="속성" />
          </columns>
          <rows>
            <row index="1">
              <cell column="대상">버튼 hover/press</cell>
              <cell column="duration">150ms</cell>
              <cell column="easing">ease-out</cell>
              <cell column="속성">color, background, border</cell>
            </row>
            <row index="2">
              <cell column="대상">설문 단계 전환</cell>
              <cell column="duration">220ms</cell>
              <cell column="easing">cubic-bezier(0.2, 0, 0, 1)</cell>
              <cell column="속성">opacity, transform</cell>
            </row>
            <row index="3">
              <cell column="대상">모달</cell>
              <cell column="duration">180ms</cell>
              <cell column="easing">ease-out</cell>
              <cell column="속성">opacity, transform</cell>
            </row>
            <row index="4">
              <cell column="대상">토스트</cell>
              <cell column="duration">180ms</cell>
              <cell column="easing">ease-out</cell>
              <cell column="속성">opacity, transform</cell>
            </row>
          </rows>
        </table>
        <paragraph>규칙:</paragraph>
        <list sequence="74" type="unordered">
          <item>width, height, top, left를 애니메이션하지 않는다.</item>
          <item>설문 화면 전환 시 레이아웃 높이를 고정하지 말고 콘텐츠에 맞추되, 이미지 영역은 aspect-ratio로 공간을 예약한다.</item>
          <item>이미지 lazy loading을 적용하되 다음 문항의 전각 이미지와 지도 이미지는 prefetch한다.</item>
        </list>
      </section>
      <section level="3" id="10.2" title="10.2 성능 목표">
        <table sequence="75">
          <columns>
            <column index="1" name="지표" />
            <column index="2" name="목표" />
          </columns>
          <rows>
            <row index="1">
              <cell column="지표">모바일 LCP</cell>
              <cell column="목표">2.5초 이하</cell>
            </row>
            <row index="2">
              <cell column="지표">INP</cell>
              <cell column="목표">200ms 이하</cell>
            </row>
            <row index="3">
              <cell column="지표">CLS</cell>
              <cell column="목표">0.1 이하</cell>
            </row>
            <row index="4">
              <cell column="지표">설문 다음 단계 응답</cell>
              <cell column="목표">탭 후 300ms 이내 시각 반응</cell>
            </row>
            <row index="5">
              <cell column="지표">이미지 변환본</cell>
              <cell column="목표">공개 페이지 500KB 이하 권장</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="11." title="11. 데이터 모델">
      <section level="3" id="11.1" title="11.1 주요 엔티티">
        <code_block sequence="76" language="mermaid"><![CDATA[
erDiagram
  ADMIN_USERS ||--o{ AUDIT_LOGS : writes
  SHORTCUT_LINKS ||--o{ SHORTCUT_LINK_TRANSLATIONS : has
  SURVEY_VERSIONS ||--o{ SURVEY_QUESTIONS : has
  SURVEY_QUESTIONS ||--o{ QUESTION_TRANSLATIONS : has
  SURVEY_QUESTIONS ||--o{ QUESTION_CHOICES : has
  QUESTION_CHOICES ||--o{ CHOICE_TRANSLATIONS : has
  QUESTION_CHOICES ||--o{ CHOICE_SCORES : has
  RESULT_TYPES ||--o{ RESULT_TYPE_TRANSLATIONS : has
  RESULT_TYPES ||--o{ CHOICE_SCORES : receives
  SUBMISSIONS ||--o{ SUBMISSION_ANSWERS : has
  SUBMISSIONS ||--|| SUBMISSION_PROFILE : has
]]></code_block>
      </section>
      <section level="3" id="11.2" title="11.2 테이블 명세">
        <section level="4" id="locales" title="`locales`">
          <table sequence="77">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`code`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">PK, `ko/en/zh-CN/ja`</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`name`</cell>
                <cell column="타입">varchar(40)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`is_enabled`</cell>
                <cell column="타입">boolean</cell>
                <cell column="제약">default true</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`sort_order`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="shortcut-links" title="`shortcut_links`">
          <table sequence="78">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`key`</cell>
                <cell column="타입">varchar(50)</cell>
                <cell column="제약">unique, not null</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`url`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`icon`</cell>
                <cell column="타입">varchar(50)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`open_target`</cell>
                <cell column="타입">enum</cell>
                <cell column="제약">`same_tab/new_tab`</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`is_visible`</cell>
                <cell column="타입">boolean</cell>
                <cell column="제약">default true</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`sort_order`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`created_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="9">
                <cell column="컬럼">`updated_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="shortcut-link-translations" title="`shortcut_link_translations`">
          <table sequence="79">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`link_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`locale`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`label`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`description`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">nullable</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(link_id, locale)`</paragraph>
        </section>
        <section level="4" id="survey-versions" title="`survey_versions`">
          <table sequence="80">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`version`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">unique</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`status`</cell>
                <cell column="타입">enum</cell>
                <cell column="제약">`draft/published/archived`</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`published_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`created_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="survey-questions" title="`survey_questions`">
          <table sequence="81">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`survey_version_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`question_no`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">1~30</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`place_key`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`place_image_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK media</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`map_image_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK media</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`is_required`</cell>
                <cell column="타입">boolean</cell>
                <cell column="제약">default true</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`is_published`</cell>
                <cell column="타입">boolean</cell>
                <cell column="제약">default false</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(survey_version_id, question_no)`</paragraph>
        </section>
        <section level="4" id="question-translations" title="`question_translations`">
          <table sequence="82">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`question_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`locale`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`place_name`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`place_description`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`map_caption`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`question_title`</cell>
                <cell column="타입">varchar(120)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`question_body`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="9">
                <cell column="컬럼">`place_image_alt`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="10">
                <cell column="컬럼">`map_image_alt`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(question_id, locale)`</paragraph>
        </section>
        <section level="4" id="question-choices" title="`question_choices`">
          <table sequence="83">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`question_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`choice_no`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">1~5</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`created_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(question_id, choice_no)`</paragraph>
        </section>
        <section level="4" id="choice-translations" title="`choice_translations`">
          <table sequence="84">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`choice_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`locale`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`text`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(choice_id, locale)`</paragraph>
        </section>
        <section level="4" id="result-types" title="`result_types`">
          <table sequence="85">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`code`</cell>
                <cell column="타입">varchar(50)</cell>
                <cell column="제약">unique</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`priority`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`result_image_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK media</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`share_image_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK media</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`is_published`</cell>
                <cell column="타입">boolean</cell>
                <cell column="제약">default false</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="result-type-translations" title="`result_type_translations`">
          <table sequence="86">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`result_type_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`locale`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`name`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`summary`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`description`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`share_text`</cell>
                <cell column="타입">varchar(160)</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(result_type_id, locale)`</paragraph>
        </section>
        <section level="4" id="choice-scores" title="`choice_scores`">
          <table sequence="87">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`choice_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`result_type_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`score`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">0~5</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(choice_id, result_type_id)`</paragraph>
        </section>
        <section level="4" id="submissions" title="`submissions`">
          <table sequence="88">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`token`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">unique, public result token</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`locale`</cell>
                <cell column="타입">varchar(10)</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`survey_version_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`status`</cell>
                <cell column="타입">enum</cell>
                <cell column="제약">`started/in_progress/completed/abandoned`</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`result_type_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK nullable</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`score_snapshot`</cell>
                <cell column="타입">jsonb</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`started_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="9">
                <cell column="컬럼">`completed_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="10">
                <cell column="컬럼">`ip_hash`</cell>
                <cell column="타입">varchar(128)</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="11">
                <cell column="컬럼">`user_agent_hash`</cell>
                <cell column="타입">varchar(128)</cell>
                <cell column="제약">nullable</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="submission-profile" title="`submission_profile`">
          <table sequence="89">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`submission_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK, FK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`name_enc`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">encrypted</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`gender_enc`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">encrypted</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`age_enc`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">encrypted</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`nationality_enc`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">encrypted</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`gender_code`</cell>
                <cell column="타입">varchar(30)</cell>
                <cell column="제약">통계용</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`age_band`</cell>
                <cell column="타입">varchar(20)</cell>
                <cell column="제약">통계용</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`nationality_code`</cell>
                <cell column="타입">varchar(2)</cell>
                <cell column="제약">통계용</cell>
              </row>
              <row index="9">
                <cell column="컬럼">`privacy_agreed_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="10">
                <cell column="컬럼">`retention_until`</cell>
                <cell column="타입">date</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="submission-answers" title="`submission_answers`">
          <table sequence="90">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`submission_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`question_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`choice_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`answered_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
          <paragraph>Unique: `(submission_id, question_id)`</paragraph>
        </section>
        <section level="4" id="media-assets" title="`media_assets`">
          <table sequence="91">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`type`</cell>
                <cell column="타입">enum</cell>
                <cell column="제약">`place/map/result/share/qr/logo/other`</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`storage_key`</cell>
                <cell column="타입">text</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`mime_type`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`width`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`height`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`size_bytes`</cell>
                <cell column="타입">int</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`created_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
        <section level="4" id="audit-logs" title="`audit_logs`">
          <table sequence="92">
            <columns>
              <column index="1" name="컬럼" />
              <column index="2" name="타입" />
              <column index="3" name="제약" />
            </columns>
            <rows>
              <row index="1">
                <cell column="컬럼">`id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">PK</cell>
              </row>
              <row index="2">
                <cell column="컬럼">`admin_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">FK</cell>
              </row>
              <row index="3">
                <cell column="컬럼">`action`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="4">
                <cell column="컬럼">`entity_type`</cell>
                <cell column="타입">varchar(80)</cell>
                <cell column="제약">not null</cell>
              </row>
              <row index="5">
                <cell column="컬럼">`entity_id`</cell>
                <cell column="타입">uuid</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="6">
                <cell column="컬럼">`before`</cell>
                <cell column="타입">jsonb</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="7">
                <cell column="컬럼">`after`</cell>
                <cell column="타입">jsonb</cell>
                <cell column="제약">nullable</cell>
              </row>
              <row index="8">
                <cell column="컬럼">`created_at`</cell>
                <cell column="타입">timestamptz</cell>
                <cell column="제약">not null</cell>
              </row>
            </rows>
          </table>
        </section>
      </section>
    </section>
    <section level="2" id="12.-api" title="12. API 명세">
      <section level="3" id="12.1" title="12.1 공통 응답 형식">
        <paragraph>성공:</paragraph>
        <code_block sequence="93" language="json"><![CDATA[
{
  "data": {},
  "meta": {
    "requestId": "req_123"
  }
}
]]></code_block>
        <paragraph>실패:</paragraph>
        <code_block sequence="94" language="json"><![CDATA[
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "입력값을 확인해 주세요.",
    "details": [
      { "field": "age", "message": "나이는 1~120 사이 숫자로 입력해 주세요." }
    ]
  },
  "meta": {
    "requestId": "req_123"
  }
}
]]></code_block>
      </section>
      <section level="3" id="12.2-api" title="12.2 공개 API">
        <table sequence="95">
          <columns>
            <column index="1" name="Method" />
            <column index="2" name="Endpoint" />
            <column index="3" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/public/:locale/home`</cell>
              <cell column="설명">메인 링크/문구 조회</cell>
            </row>
            <row index="2">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/public/:locale/tour`</cell>
              <cell column="설명">공개 중인 설문 버전/문항/결과 설정 조회</cell>
            </row>
            <row index="3">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/public/tour/submissions`</cell>
              <cell column="설명">프로필/동의 저장, 제출 세션 생성</cell>
            </row>
            <row index="4">
              <cell column="Method">PUT</cell>
              <cell column="Endpoint">`/api/public/tour/submissions/:id/answers/:questionId`</cell>
              <cell column="설명">답변 저장/수정</cell>
            </row>
            <row index="5">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/public/tour/submissions/:id/complete`</cell>
              <cell column="설명">결과 계산 및 완료</cell>
            </row>
            <row index="6">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/public/:locale/results/:token`</cell>
              <cell column="설명">결과 조회</cell>
            </row>
          </rows>
        </table>
        <section level="4" id="post-api-public-tour-submissions" title="`POST /api/public/tour/submissions`">
          <paragraph>Request:</paragraph>
          <code_block sequence="96" language="json"><![CDATA[
{
  "locale": "ko",
  "profile": {
    "name": "홍길동",
    "gender": "male",
    "age": 32,
    "nationality": "KR"
  },
  "agreements": {
    "privacy": true,
    "retention": true,
    "sensitiveNotice": true
  }
}
]]></code_block>
          <paragraph>Response:</paragraph>
          <code_block sequence="97" language="json"><![CDATA[
{
  "data": {
    "submissionId": "uuid",
    "totalQuestions": 30,
    "resumeToken": "opaque-token"
  }
}
]]></code_block>
        </section>
      </section>
      <section level="3" id="12.3-api" title="12.3 관리자 API">
        <table sequence="98">
          <columns>
            <column index="1" name="Method" />
            <column index="2" name="Endpoint" />
            <column index="3" name="설명" />
          </columns>
          <rows>
            <row index="1">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/admin/auth/login`</cell>
              <cell column="설명">로그인</cell>
            </row>
            <row index="2">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/admin/auth/logout`</cell>
              <cell column="설명">로그아웃</cell>
            </row>
            <row index="3">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/admin/me`</cell>
              <cell column="설명">현재 관리자</cell>
            </row>
            <row index="4">
              <cell column="Method">GET/POST</cell>
              <cell column="Endpoint">`/api/admin/links`</cell>
              <cell column="설명">링크 목록/생성</cell>
            </row>
            <row index="5">
              <cell column="Method">PUT/DELETE</cell>
              <cell column="Endpoint">`/api/admin/links/:id`</cell>
              <cell column="설명">링크 수정/삭제</cell>
            </row>
            <row index="6">
              <cell column="Method">GET/POST</cell>
              <cell column="Endpoint">`/api/admin/tour/questions`</cell>
              <cell column="설명">문항 목록/생성</cell>
            </row>
            <row index="7">
              <cell column="Method">PUT</cell>
              <cell column="Endpoint">`/api/admin/tour/questions/:id`</cell>
              <cell column="설명">문항 수정</cell>
            </row>
            <row index="8">
              <cell column="Method">GET/POST</cell>
              <cell column="Endpoint">`/api/admin/tour/results`</cell>
              <cell column="설명">결과 유형 목록/생성</cell>
            </row>
            <row index="9">
              <cell column="Method">PUT</cell>
              <cell column="Endpoint">`/api/admin/tour/results/:id`</cell>
              <cell column="설명">결과 유형 수정</cell>
            </row>
            <row index="10">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/admin/submissions`</cell>
              <cell column="설명">참여자 목록</cell>
            </row>
            <row index="11">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/admin/submissions/export`</cell>
              <cell column="설명">엑셀 다운로드</cell>
            </row>
            <row index="12">
              <cell column="Method">GET</cell>
              <cell column="Endpoint">`/api/admin/stats`</cell>
              <cell column="설명">통계 조회</cell>
            </row>
            <row index="13">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/admin/media`</cell>
              <cell column="설명">미디어 업로드</cell>
            </row>
            <row index="14">
              <cell column="Method">POST</cell>
              <cell column="Endpoint">`/api/admin/qr`</cell>
              <cell column="설명">QR 생성</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="12.4-http" title="12.4 HTTP 상태 코드">
        <table sequence="99">
          <columns>
            <column index="1" name="코드" />
            <column index="2" name="사용 조건" />
          </columns>
          <rows>
            <row index="1">
              <cell column="코드">200</cell>
              <cell column="사용 조건">조회/수정 성공</cell>
            </row>
            <row index="2">
              <cell column="코드">201</cell>
              <cell column="사용 조건">생성 성공</cell>
            </row>
            <row index="3">
              <cell column="코드">400</cell>
              <cell column="사용 조건">유효성 오류</cell>
            </row>
            <row index="4">
              <cell column="코드">401</cell>
              <cell column="사용 조건">인증 필요</cell>
            </row>
            <row index="5">
              <cell column="코드">403</cell>
              <cell column="사용 조건">권한 없음</cell>
            </row>
            <row index="6">
              <cell column="코드">404</cell>
              <cell column="사용 조건">리소스 없음</cell>
            </row>
            <row index="7">
              <cell column="코드">409</cell>
              <cell column="사용 조건">중복/상태 충돌</cell>
            </row>
            <row index="8">
              <cell column="코드">413</cell>
              <cell column="사용 조건">업로드 용량 초과</cell>
            </row>
            <row index="9">
              <cell column="코드">429</cell>
              <cell column="사용 조건">요청 과다</cell>
            </row>
            <row index="10">
              <cell column="코드">500</cell>
              <cell column="사용 조건">서버 오류</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="13." title="13. 상태값 정의">
      <section level="3" id="13.1" title="13.1 제출 상태">
        <table sequence="100">
          <columns>
            <column index="1" name="상태" />
            <column index="2" name="의미" />
            <column index="3" name="전환" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상태">`started`</cell>
              <cell column="의미">세션 생성됨</cell>
              <cell column="전환">`in_progress`, `abandoned`</cell>
            </row>
            <row index="2">
              <cell column="상태">`in_progress`</cell>
              <cell column="의미">1개 이상 응답</cell>
              <cell column="전환">`completed`, `abandoned`</cell>
            </row>
            <row index="3">
              <cell column="상태">`completed`</cell>
              <cell column="의미">모든 필수 문항 응답, 결과 산출</cell>
              <cell column="전환">종료</cell>
            </row>
            <row index="4">
              <cell column="상태">`abandoned`</cell>
              <cell column="의미">24시간 내 미완료</cell>
              <cell column="전환">종료</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="13.2" title="13.2 콘텐츠 상태">
        <table sequence="101">
          <columns>
            <column index="1" name="상태" />
            <column index="2" name="의미" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상태">`draft`</cell>
              <cell column="의미">관리자 편집 중, 공개 안 됨</cell>
            </row>
            <row index="2">
              <cell column="상태">`published`</cell>
              <cell column="의미">사용자 화면 노출</cell>
            </row>
            <row index="3">
              <cell column="상태">`archived`</cell>
              <cell column="의미">보관, 신규 노출 안 됨</cell>
            </row>
            <row index="4">
              <cell column="상태">`missing_translation`</cell>
              <cell column="의미">일부 언어 누락</cell>
            </row>
            <row index="5">
              <cell column="상태">`review_required`</cell>
              <cell column="의미">번역/배점 검토 필요</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="13.3-ui" title="13.3 UI 상태">
        <table sequence="102">
          <columns>
            <column index="1" name="상태" />
            <column index="2" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상태">`idle`</cell>
              <cell column="기준">기본</cell>
            </row>
            <row index="2">
              <cell column="상태">`loading`</cell>
              <cell column="기준">API 요청 중</cell>
            </row>
            <row index="3">
              <cell column="상태">`success`</cell>
              <cell column="기준">저장/전송 성공</cell>
            </row>
            <row index="4">
              <cell column="상태">`error`</cell>
              <cell column="기준">요청 실패 또는 입력 오류</cell>
            </row>
            <row index="5">
              <cell column="상태">`empty`</cell>
              <cell column="기준">표시할 데이터 없음</cell>
            </row>
            <row index="6">
              <cell column="상태">`disabled`</cell>
              <cell column="기준">조건 미충족</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="14." title="14. 보안 및 개인정보">
      <section level="3" id="14.1" title="14.1 개인정보 암호화">
        <table sequence="103">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">암호화 대상</cell>
              <cell column="기준">이름, 성별 원본, 나이 원본, 국적 원본</cell>
            </row>
            <row index="2">
              <cell column="항목">알고리즘</cell>
              <cell column="기준">AES-256-GCM</cell>
            </row>
            <row index="3">
              <cell column="항목">키 관리</cell>
              <cell column="기준">환경변수 직접 하드코딩 금지, KMS 또는 Secret Manager 사용</cell>
            </row>
            <row index="4">
              <cell column="항목">검색/통계</cell>
              <cell column="기준">복호화 없이 가능한 `gender_code`, `age_band`, `nationality_code` 별도 저장</cell>
            </row>
            <row index="5">
              <cell column="항목">IP/User-Agent</cell>
              <cell column="기준">원문 저장 금지, salt 포함 hash 저장</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="14.2" title="14.2 관리자 보안">
        <list sequence="104" type="unordered">
          <item>관리자 쿠키는 `HttpOnly`, `Secure`, `SameSite=Lax` 이상을 적용한다.</item>
          <item>상태 변경 API는 CSRF 보호를 적용한다.</item>
          <item>로그인 실패는 5회 기준 15분 잠금한다.</item>
          <item>개인정보 조회/다운로드는 audit log를 남긴다.</item>
          <item>관리자 권한은 최소 3단계로 구분한다.</item>
        </list>
        <table sequence="105">
          <columns>
            <column index="1" name="권한" />
            <column index="2" name="가능 작업" />
          </columns>
          <rows>
            <row index="1">
              <cell column="권한">`SUPER_ADMIN`</cell>
              <cell column="가능 작업">전체 설정, 계정 관리, 개인정보 다운로드</cell>
            </row>
            <row index="2">
              <cell column="권한">`CONTENT_MANAGER`</cell>
              <cell column="가능 작업">링크/문항/결과/미디어 관리</cell>
            </row>
            <row index="3">
              <cell column="권한">`ANALYST`</cell>
              <cell column="가능 작업">통계 조회, 비식별 데이터 다운로드</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="14.3" title="14.3 보관 및 삭제">
        <list sequence="106" type="unordered">
          <item>기본 개인정보 보관 기간은 1년.</item>
          <item>보관 기간 만료 시 개인정보 암호문과 통계 식별 가능 데이터를 삭제하거나 익명화한다.</item>
          <item>결과 통계는 개인 식별이 불가능한 집계 데이터만 보존 가능하다.</item>
        </list>
      </section>
    </section>
    <section level="2" id="15." title="15. 예외 처리 기준">
      <section level="3" id="15.1" title="15.1 공개 사용자 예외">
        <table sequence="107">
          <columns>
            <column index="1" name="예외" />
            <column index="2" name="처리" />
          </columns>
          <rows>
            <row index="1">
              <cell column="예외">API 실패</cell>
              <cell column="처리">동일 요청 1회 자동 재시도 후 오류 토스트</cell>
            </row>
            <row index="2">
              <cell column="예외">답변 저장 실패</cell>
              <cell column="처리">화면 유지, 선택 상태 임시 보존, 재시도 버튼 표시</cell>
            </row>
            <row index="3">
              <cell column="예외">세션 만료</cell>
              <cell column="처리">새로 시작 안내 모달</cell>
            </row>
            <row index="4">
              <cell column="예외">중복 완료 요청</cell>
              <cell column="처리">기존 결과 페이지로 이동</cell>
            </row>
            <row index="5">
              <cell column="예외">필수 문항 누락</cell>
              <cell column="처리">누락 문항으로 이동</cell>
            </row>
            <row index="6">
              <cell column="예외">브라우저 공유 미지원</cell>
              <cell column="처리">링크 복사 버튼 표시</cell>
            </row>
            <row index="7">
              <cell column="예외">Clipboard API 실패</cell>
              <cell column="처리">URL 선택 가능한 모달 표시</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="15.2" title="15.2 관리자 예외">
        <table sequence="108">
          <columns>
            <column index="1" name="예외" />
            <column index="2" name="처리" />
          </columns>
          <rows>
            <row index="1">
              <cell column="예외">저장 충돌</cell>
              <cell column="처리">최신 데이터 갱신 안내, 덮어쓰기 금지</cell>
            </row>
            <row index="2">
              <cell column="예외">번역 누락</cell>
              <cell column="처리">공개 저장 차단, 누락 언어 표시</cell>
            </row>
            <row index="3">
              <cell column="예외">파일 용량 초과</cell>
              <cell column="처리">업로드 중단, 최대 용량 안내</cell>
            </row>
            <row index="4">
              <cell column="예외">엑셀 다운로드 시간 초과</cell>
              <cell column="처리">백그라운드 생성 후 알림 방식 사용</cell>
            </row>
            <row index="5">
              <cell column="예외">권한 부족</cell>
              <cell column="처리">403 화면, 요청 리소스 정보 노출 금지</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="16." title="16. 콘텐츠 작성 규칙">
      <section level="3" id="16.1" title="16.1 다국어 문구 길이">
        <table sequence="109">
          <columns>
            <column index="1" name="위치" />
            <column index="2" name="한국어" />
            <column index="3" name="영어" />
            <column index="4" name="중국어" />
            <column index="5" name="일본어" />
          </columns>
          <rows>
            <row index="1">
              <cell column="위치">메인 버튼 라벨</cell>
              <cell column="한국어">16자 이하</cell>
              <cell column="영어">32자 이하</cell>
              <cell column="중국어">16자 이하</cell>
              <cell column="일본어">18자 이하</cell>
            </row>
            <row index="2">
              <cell column="위치">질문 제목</cell>
              <cell column="한국어">24자 이하</cell>
              <cell column="영어">60자 이하</cell>
              <cell column="중국어">28자 이하</cell>
              <cell column="일본어">32자 이하</cell>
            </row>
            <row index="3">
              <cell column="위치">선택지</cell>
              <cell column="한국어">70자 이하</cell>
              <cell column="영어">150자 이하</cell>
              <cell column="중국어">80자 이하</cell>
              <cell column="일본어">90자 이하</cell>
            </row>
            <row index="4">
              <cell column="위치">결과 요약</cell>
              <cell column="한국어">80자 이하</cell>
              <cell column="영어">160자 이하</cell>
              <cell column="중국어">90자 이하</cell>
              <cell column="일본어">100자 이하</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="16.2-alt" title="16.2 이미지 alt 작성 규칙">
        <list sequence="110" type="unordered">
          <item>전각 이미지는 `봉은사 {전각명} 전경` 형식으로 작성한다.</item>
          <item>지도 이미지는 `현재 위치가 표시된 봉은사 이동 지도` 형식으로 작성한다.</item>
          <item>결과 이미지는 결과 유형의 의미를 설명한다.</item>
          <item>`이미지`, `사진`처럼 정보 없는 alt는 금지한다.</item>
        </list>
      </section>
      <section level="3" id="16.3" title="16.3 관리자 번역 상태">
        <table sequence="111">
          <columns>
            <column index="1" name="상태" />
            <column index="2" name="조건" />
          </columns>
          <rows>
            <row index="1">
              <cell column="상태">완료</cell>
              <cell column="조건">4개 국어 필수 필드 모두 입력</cell>
            </row>
            <row index="2">
              <cell column="상태">누락</cell>
              <cell column="조건">하나 이상의 언어 필수 필드 비어 있음</cell>
            </row>
            <row index="3">
              <cell column="상태">검토 필요</cell>
              <cell column="조건">입력은 있으나 마지막 수정 후 검토 체크 없음</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="17." title="17. 테스트 및 검수 기준">
      <section level="3" id="17.1" title="17.1 공개 사용자 검수">
        <table sequence="112">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">360px 모바일</cell>
              <cell column="기준">가로 스크롤 없음</cell>
            </row>
            <row index="2">
              <cell column="항목">390px 모바일</cell>
              <cell column="기준">설문 선택지 텍스트 잘림 없음</cell>
            </row>
            <row index="3">
              <cell column="항목">480px 이상</cell>
              <cell column="기준">공개 화면 캔버스 중앙 정렬</cell>
            </row>
            <row index="4">
              <cell column="항목">언어 전환</cell>
              <cell column="기준">동일 화면에서 콘텐츠 변경</cell>
            </row>
            <row index="5">
              <cell column="항목">설문 완료</cell>
              <cell column="기준">30개 응답 후 결과 산출</cell>
            </row>
            <row index="6">
              <cell column="항목">새로고침</cell>
              <cell column="기준">진행 중 세션 복구 가능</cell>
            </row>
            <row index="7">
              <cell column="항목">공유</cell>
              <cell column="기준">카카오톡/X/링크 복사 동작</cell>
            </row>
            <row index="8">
              <cell column="항목">접근성</cell>
              <cell column="기준">키보드 탭 순서와 focus 확인</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="17.2" title="17.2 관리자 검수">
        <table sequence="113">
          <columns>
            <column index="1" name="항목" />
            <column index="2" name="기준" />
          </columns>
          <rows>
            <row index="1">
              <cell column="항목">링크 관리</cell>
              <cell column="기준">추가/수정/순서 변경/비노출 반영</cell>
            </row>
            <row index="2">
              <cell column="항목">문항 관리</cell>
              <cell column="기준">4개 국어 입력, 이미지, 배점 저장</cell>
            </row>
            <row index="3">
              <cell column="항목">공개 저장 차단</cell>
              <cell column="기준">필수 누락 시 공개 불가</cell>
            </row>
            <row index="4">
              <cell column="항목">결과 계산</cell>
              <cell column="기준">관리자 설정 배점대로 결과 산출</cell>
            </row>
            <row index="5">
              <cell column="항목">통계</cell>
              <cell column="기준">기간/국적/성별/나이 필터 동작</cell>
            </row>
            <row index="6">
              <cell column="항목">엑셀</cell>
              <cell column="기준">권한별 컬럼 노출 차등</cell>
            </row>
            <row index="7">
              <cell column="항목">audit log</cell>
              <cell column="기준">개인정보 조회/다운로드 기록</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="17.3" title="17.3 최소 자동 테스트">
        <table sequence="114">
          <columns>
            <column index="1" name="영역" />
            <column index="2" name="테스트" />
          </columns>
          <rows>
            <row index="1">
              <cell column="영역">scoring</cell>
              <cell column="테스트">선택지 배점 합산, 동점 처리</cell>
            </row>
            <row index="2">
              <cell column="영역">i18n</cell>
              <cell column="테스트">locale fallback, 번역 누락 표시</cell>
            </row>
            <row index="3">
              <cell column="영역">validation</cell>
              <cell column="테스트">프로필 입력 유효성</cell>
            </row>
            <row index="4">
              <cell column="영역">API</cell>
              <cell column="테스트">제출 생성, 답변 저장, 완료</cell>
            </row>
            <row index="5">
              <cell column="영역">admin</cell>
              <cell column="테스트">공개 저장 필수값 검증</cell>
            </row>
            <row index="6">
              <cell column="영역">security</cell>
              <cell column="테스트">관리자 미인증 접근 차단</cell>
            </row>
          </rows>
        </table>
      </section>
    </section>
    <section level="2" id="18." title="18. 운영 기준">
      <section level="3" id="18.1" title="18.1 배포 전 체크">
        <list sequence="115" type="unordered">
          <item>운영 도메인 HTTPS 적용.</item>
          <item>관리자 계정 기본 비밀번호 제거.</item>
          <item>개인정보 암호화 키 운영 환경 분리.</item>
          <item>QR 코드가 운영 URL을 가리키는지 확인.</item>
          <item>OG 이미지 URL이 외부에서 접근 가능한지 확인.</item>
          <item>robots 정책에서 관리자 경로 인덱싱 차단.</item>
        </list>
      </section>
      <section level="3" id="18.2" title="18.2 로그 기준">
        <table sequence="116">
          <columns>
            <column index="1" name="로그" />
            <column index="2" name="저장 내용" />
            <column index="3" name="개인정보" />
          </columns>
          <rows>
            <row index="1">
              <cell column="로그">application log</cell>
              <cell column="저장 내용">오류 코드, requestId, endpoint</cell>
              <cell column="개인정보">원문 저장 금지</cell>
            </row>
            <row index="2">
              <cell column="로그">audit log</cell>
              <cell column="저장 내용">관리자 작업, 변경 전/후 일부</cell>
              <cell column="개인정보">개인정보 필드는 마스킹</cell>
            </row>
            <row index="3">
              <cell column="로그">analytics event</cell>
              <cell column="저장 내용">page_view, start, answer, complete, share</cell>
              <cell column="개인정보">제출 ID는 내부 UUID만</cell>
            </row>
          </rows>
        </table>
      </section>
      <section level="3" id="18.3" title="18.3 백업">
        <list sequence="117" type="unordered">
          <item>DB는 일 1회 이상 백업한다.</item>
          <item>미디어 스토리지는 버전 관리 또는 삭제 보관 기간 30일을 적용한다.</item>
          <item>개인정보 삭제 요청 처리 시 백업본의 복구 제한 정책을 별도 문서화한다.</item>
        </list>
      </section>
    </section>
    <section level="2" id="19." title="19. 구현 완료 정의">
      <paragraph>아래 조건을 모두 만족해야 구현 완료로 본다.</paragraph>
      <list sequence="118" type="unordered">
        <item>공개 메인 페이지에서 4개 국어 전환이 동작한다.</item>
        <item>관리자에서 메인 바로가기 버튼의 텍스트, URL, 순서, 노출 여부를 수정할 수 있다.</item>
        <item>개인정보 동의와 프로필 입력 후 설문을 시작할 수 있다.</item>
        <item>30개 문항, 각 5개 선택지, 전각 이미지, 설명, 지도 이미지가 관리자 데이터로 렌더링된다.</item>
        <item>선택지 배점 합산으로 결과 유형이 산출된다.</item>
        <item>결과 페이지에서 카카오톡, X, OS 공유/링크 복사가 동작한다.</item>
        <item>관리자에서 문항/선택지/배점/결과 유형/이미지를 4개 국어로 관리할 수 있다.</item>
        <item>관리자 대시보드에서 참여자 수, 국적, 성별, 나이, 결과 유형 통계를 확인할 수 있다.</item>
        <item>권한 있는 관리자가 엑셀을 다운로드할 수 있다.</item>
        <item>개인정보는 암호화 저장되고 개인정보 조회/다운로드 로그가 남는다.</item>
        <item>인쇄용 QR을 SVG, PNG 300dpi, PDF로 다운로드할 수 있다.</item>
        <item>360px 모바일에서 가로 스크롤이 없고 주요 버튼 터치 영역이 44px 이상이다.</item>
      </list>
    </section>
  </section>
</specification>
```
