import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

export const ACCESS_COOKIE = "lunchfit_dashboard";

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
const same = (a: string, b: string) => timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));

/** 쿠키에는 접속 코드 대신 이 값을 넣습니다. */
export const accessToken = () => sha256(`dashboard:${process.env.DASHBOARD_ACCESS_CODE ?? ""}`);

export function isAccessCode(code: string) {
  const expected = process.env.DASHBOARD_ACCESS_CODE;
  return Boolean(expected) && same(code, expected as string);
}

/** 이 PC에서 개발 서버로 볼 때는 바로 열고, 그 밖에는 접속 코드를 확인한 사람만 엽니다. */
export async function canViewDashboard() {
  const host = ((await headers()).get("host") ?? "").replace(/:\d+$/, "");
  if (process.env.NODE_ENV === "development" && (host === "localhost" || host === "127.0.0.1")) return true;
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  return Boolean(process.env.DASHBOARD_ACCESS_CODE && token) && same(token as string, accessToken());
}
