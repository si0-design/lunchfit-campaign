/**
 * /apply 질문, /results와 /dashboard 문구.
 * 배열 순서가 곧 질문 순서입니다. 문구와 선택지는 여기서만 고치면 됩니다.
 */
export type AnswerId = "team" | "genre" | "price" | "volume" | "pains" | "email";

type Base = { id: AnswerId; title: string; hint?: string; summary: string; error: string };

export type Question =
  /** 직접 입력 */
  | (Base & { kind: "text"; inputType: "text" | "email"; placeholder: string; autoComplete: string })
  /** 하나를 고르면 바로 다음 질문으로 넘어감 */
  | (Base & { kind: "choice"; options: string[] })
  /** 여러 개를 고른 뒤 다음을 누름. noneOption을 고르면 바로 넘어감 */
  | (Base & { kind: "multi"; options: string[]; noneOption: string; noteLabel: string });

export const questions: Question[] = [
  {
    id: "team",
    kind: "text",
    title: "어느 부서에서 책을 구매하시나요?",
    placeholder: "예: 인사팀, 사내 도서관",
    inputType: "text",
    autoComplete: "off",
    summary: "부서",
    error: "부서를 입력해 주세요.",
  },
  {
    id: "genre",
    kind: "choice",
    title: "어떤 분야의 책을 가장 자주 고르세요?",
    options: ["경영과 경제", "자기계발", "인문과 교양", "기술과 IT", "디자인과 예술", "여러 분야를 두루"],
    summary: "자주 고르는 분야",
    error: "분야를 하나 골라 주세요.",
  },
  {
    id: "price",
    kind: "choice",
    title: "한 권에 얼마 정도가 알맞으세요?",
    options: [
      "15,000원 미만",
      "15,000~19,900원",
      "20,000~29,900원",
      "30,000원 이상",
      "정해 둔 금액이 없습니다",
    ],
    summary: "한 권 가격대",
    error: "가격대를 하나 골라 주세요.",
  },
  {
    id: "volume",
    kind: "choice",
    title: "한 달에 몇 권쯤 구매하세요?",
    options: ["1~5권", "6~20권", "21~50권", "51권 이상", "달마다 많이 다릅니다"],
    summary: "한 달 구매량",
    error: "구매량을 하나 골라 주세요.",
  },
  {
    id: "pains",
    kind: "multi",
    title: "책을 고를 때 어떤 점이 불편하세요?",
    hint: "해당하는 것을 모두 골라 주세요.",
    options: [
      "가격을 여러 번 비교하는 일",
      "평점과 예산을 함께 맞추는 일",
      "고른 이유를 정리하는 일",
      "읽을 만한 책을 찾는 일",
    ],
    noneOption: "없습니다",
    noteLabel: "그 밖에 불편한 점 (선택)",
    summary: "불편한 점",
    error: "하나 이상 고르거나 직접 적어 주세요. 없으면 '없습니다'를 눌러 주세요.",
  },
  {
    id: "email",
    kind: "text",
    title: "쿠폰을 받을 회사\u00a0이메일을 알려 주세요",
    placeholder: "name@company.com",
    inputType: "email",
    autoComplete: "email",
    summary: "회사 이메일",
    error: "이메일 주소를 name@company.com 형식으로 입력해 주세요.",
  },
];

export const applyCopy = {
  metaTitle: "사전 신청 | 런치핏",
  progressLabel: "신청 진행률",
  back: "이전",
  next: "다음",
  submit: "신청 마치기",
  sending: "저장하고 있습니다",
  consent: "개인정보 수집과 이용에 동의합니다",
  consentDetail:
    "부서, 책 구매에 관한 답변, 회사 이메일을 파일럿 참여 안내와 쿠폰 발송에만 쓰고, 파일럿이 끝나면 삭제합니다. 동의하지 않으실 수 있으며, 이 경우 신청이 어렵습니다.",
  consentError: "동의에 체크해야 신청할 수 있습니다.",
  saveError: "신청이 저장되지 않았습니다. 답변은 그대로 있으니 잠시 뒤 다시 눌러 주세요.",
};

export const resultCopy = {
  metaTitle: "신청 결과 | 런치핏",
  title: "신청을 마쳤습니다",
  body: "차분히 답해 주셔서 고맙습니다. 남겨 주신 답변을 확인해 보세요.",
  submittedAt: "신청한 시각",
  note: "이 주소를 저장해 두면 답변을 다시 볼 수 있습니다. 이메일은 일부만 보여 드립니다.",
  home: "처음 화면으로",
  emptyTitle: "신청 내역을 찾을 수 없습니다",
  emptyBody: "주소가 잘렸거나 삭제된 신청일 수 있습니다. 신청을 마친 뒤 나온 주소를 다시 확인해 주세요.",
  emptyAction: "사전 신청하기",
  errorTitle: "신청 내역을 불러오지 못했습니다",
  errorBody: "잠시 뒤 이 페이지를 새로고침해 주세요.",
};

export const dashboardCopy = {
  metaTitle: "신청 현황 | 런치핏",
  title: "신청 현황",
  refresh: "새로고침",
  codeTitle: "접속 코드를 입력해 주세요",
  codeBody: "신청자의 이메일이 있어 담당자만 볼 수 있습니다.",
  codeLabel: "접속 코드",
  codeAction: "열기",
  emptyTitle: "아직 신청이 없습니다",
  emptyBody: "첫 신청이 들어오면 여기에 답변이 모입니다.",
  errorTitle: "신청 현황을 불러오지 못했습니다",
  errorBody: ".env.local의 Supabase 주소, 키, 접속 코드를 확인한 뒤 새로고침해 주세요.",
};
