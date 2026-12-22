import "server-only";

/** Supabase 함수를 서버에서만 호출합니다. 테이블은 외부에 닫혀 있어 정해진 함수로만 읽고 씁니다. */
export async function callDatabase<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL 또는 SUPABASE_PUBLISHABLE_KEY가 없습니다. .env.local을 확인하세요.");
  }
  const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`${name} 실패 (${response.status}): ${await response.text()}`);
  return (await response.json()) as T;
}
