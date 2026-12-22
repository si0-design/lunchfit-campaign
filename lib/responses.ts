import "server-only";
import { callDatabase } from "@/lib/supabase";

export type SurveyResponse = {
  id: string;
  created_at: string;
  team: string;
  genre: string;
  price: string;
  volume: string;
  pains: string[];
  pain_note: string;
  /** 개별 결과에서는 일부가 가려져 있고, 대시보드에서는 전체가 보입니다. */
  email: string;
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** 신청 한 건. 번호가 잘못됐거나 없으면 null입니다. */
export async function getResponse(id: string | undefined): Promise<SurveyResponse | null> {
  if (!id || !UUID.test(id)) return null;
  return callDatabase<SurveyResponse | null>("get_apply_response", { p_id: id });
}

/** 전체 신청. 접속 코드가 DB에 등록된 것과 다르면 null입니다. */
export async function listResponses(): Promise<SurveyResponse[] | null> {
  return callDatabase<SurveyResponse[] | null>("list_apply_responses", {
    p_code: process.env.DASHBOARD_ACCESS_CODE ?? "",
  });
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
