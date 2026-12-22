# 런치핏 사전 신청 캠페인

6주 파일럿에 참여할 사내 도서 구매 담당자를 모집하는 랜딩페이지입니다. Next.js로 만들었습니다.

## 실행

Node.js 20.9 이상이 필요합니다. (https://nodejs.org 의 LTS 버전)

**Windows에서 바로 실행:** `start-dev.bat`을 더블클릭합니다. 처음 한 번은 패키지를 설치하느라 시간이 걸립니다.

**터미널에서 실행:**

```powershell
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 파일을 저장하면 화면이 바로 바뀝니다.

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용으로 빌드 |
| `npm run start` | 빌드한 결과 실행 |
| `npm run lint` | 코드 검사 |

## 폴더 구조

```
app/
  layout.tsx            글꼴, 페이지 제목과 설명
  page.tsx              메인 페이지 (섹션 순서)
  apply/page.tsx        신청 페이지 /apply
  results/page.tsx      개별 결과 페이지 /results?responseId=...
  dashboard/page.tsx    신청 현황 /dashboard
  actions.ts            답변 저장, 대시보드 접속 확인
  result/page.tsx       예전 결과 주소 (신청 페이지로 이동)
  globals.css           색, 간격, 공통 스타일
components/
  Hero.tsx              첫 화면
  Countdown.tsx         마감 카운트다운
  PainPoints.tsx        이런 불편, 있으셨죠?
  BookShelf.tsx         예시 책장 (거르기 버튼)
  Schedule.tsx          진행 일정과 참여 방법
  SignupSection.tsx     메인 하단의 짧은 신청 안내
  SignupForm.tsx        /apply 단계별 질문
  ApplyResult.tsx       신청 한 건의 답변
  Dashboard.tsx         신청 현황 차트와 표
  Footer.tsx            페이지 하단
content/
  campaign.ts           메인 페이지 문구
  apply.ts              신청 질문, 선택지, 결과와 대시보드 문구
  sample-books.ts       예시 책 목록
lib/
  signup.ts             작성 중인 답변 임시 보관
  validate.ts           입력 확인 (화면과 서버 공통)
  supabase.ts           DB 호출 (서버 전용)
  responses.ts          응답 조회
  dashboard-access.ts   대시보드 접속 확인
supabase/migrations/    DB 구조 SQL
styles/                 섹션별 스타일
public/images/          첫 화면 이미지 (PC용, 휴대폰용)
design-reference/       원본 HTML
```

## 자주 하는 수정

- **메인 문구:** `content/campaign.ts`
- **신청 질문과 순서:** `content/apply.ts`
- **마감일:** `content/campaign.ts`의 `countdown` (`endsAt`과 안내 문구 `deadline`을 함께 수정)
- **색:** `app/globals.css` 맨 위의 `:root`
- **섹션 순서:** `app/page.tsx`

## 신청 답변과 DB

답변은 Supabase `book-store` 프로젝트의 `apply_responses` 테이블에 저장됩니다.

- 테이블은 외부에서 직접 읽거나 쓸 수 없고, 정해진 함수 3개로만 씁니다: 저장, 한 건 조회, 전체 조회(접속 코드 필요).
- `/results?responseId=...`는 그 신청 한 건만 보여 주고 이메일은 일부를 가립니다. 주소를 아는 사람은 볼 수 있습니다.
- `/dashboard`는 이 PC의 개발 서버(localhost)에서는 바로 열리고, 배포하면 접속 코드를 묻습니다.

연결 정보는 `.env.local`에 있습니다. 이 파일은 GitHub에 올리지 마세요(이미 제외되어 있습니다). 배포할 때는 같은 값 세 개를 배포 서비스의 환경 변수에 넣어야 합니다.

접속 코드를 바꾸려면 `.env.local`의 `DASHBOARD_ACCESS_CODE`를 바꾸고 Supabase SQL Editor에서 실행하세요.

```sql
update private.dashboard_access
set code_hash = encode(sha256(convert_to('새 접속 코드', 'UTF8')), 'hex');
```

질문의 `id`나 개수를 바꾸면 DB 구조도 함께 바꿔야 합니다. 문구와 선택지만 바꾸는 것은 괜찮습니다.
