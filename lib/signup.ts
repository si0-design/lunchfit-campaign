import { useSyncExternalStore } from "react";
import { questions } from "@/content/apply";
import { isAnswered } from "@/lib/validate";

/**
 * 신청 답변의 임시 보관소.
 * 작성하는 동안만 이 브라우저 탭의 sessionStorage에 둡니다. 신청을 마치면 DB에 저장하고 여기서는 지웁니다.
 */
export type Answers = {
  team: string;
  genre: string;
  price: string;
  volume: string;
  pains: { items: string[]; note: string };
  email: string;
  /** 개인정보 수집과 이용 동의 */
  agreed: boolean;
  /** 저장까지 끝난 상태. 결과 페이지가 열리면 답변을 비웁니다. */
  submitted: boolean;
};

const KEY = "lunchfit-apply-books";
const empty: Answers = {
  team: "",
  genre: "",
  price: "",
  volume: "",
  pains: { items: [], note: "" },
  email: "",
  agreed: false,
  submitted: false,
};

let current: Answers | null = null;
const listeners = new Set<() => void>();

function read(): Answers {
  if (current) return current;
  try {
    current = { ...empty, ...JSON.parse(sessionStorage.getItem(KEY) ?? "{}") } as Answers;
  } catch {
    current = empty;
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateAnswers(change: Partial<Answers>) {
  current = { ...read(), ...change };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // 저장 공간을 쓸 수 없으면 메모리에만 둡니다.
  }
  listeners.forEach((listener) => listener());
}

/** 저장을 마친 답변만 비웁니다. 작성 중인 답변은 그대로 둡니다. */
export function clearSubmitted() {
  if (read().submitted) updateAnswers(empty);
}

/** 서버에서 미리 만든 화면에서는 null입니다. */
export function useAnswers() {
  return useSyncExternalStore<Answers | null>(subscribe, read, () => null);
}

/** 아직 답하지 않은 첫 질문의 번호(0부터). 모두 답했으면 -1. */
export const firstUnanswered = (answers: Answers) =>
  questions.findIndex((question) => !isAnswered(question, answers));
