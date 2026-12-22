"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { questions } from "@/content/apply";
import { ACCESS_COOKIE, accessToken, isAccessCode } from "@/lib/dashboard-access";
import type { Answers } from "@/lib/signup";
import { callDatabase } from "@/lib/supabase";
import { answersAreValid } from "@/lib/validate";

/** 최종 답변을 저장하고 신청 번호를 돌려줍니다. 실패하면 null입니다. */
export async function saveResponse(answers: Answers): Promise<string | null> {
  if (!answersAreValid(questions, answers)) return null;
  try {
    return await callDatabase<string>("submit_apply_response", {
      p_team: answers.team.trim(),
      p_genre: answers.genre,
      p_price: answers.price,
      p_volume: answers.volume,
      p_pains: answers.pains.items,
      p_pain_note: answers.pains.note.trim(),
      p_email: answers.email.trim(),
      p_agreed: answers.agreed,
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}

/** 대시보드 접속 코드를 확인합니다. */
export async function openDashboard(_previous: string, form: FormData): Promise<string> {
  if (!isAccessCode(String(form.get("code") ?? "").trim())) return "접속 코드가 맞지 않습니다.";
  (await cookies()).set(ACCESS_COOKIE, accessToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/dashboard",
    maxAge: 60 * 60 * 12,
  });
  redirect("/dashboard");
}
