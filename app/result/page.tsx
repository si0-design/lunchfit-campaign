import { redirect } from "next/navigation";

/** 예전 결과 주소. 이제 결과는 /results?responseId=... 에서 봅니다. */
export default function OldResultPage() {
  redirect("/apply");
}
