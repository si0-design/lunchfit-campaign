"use client";

import { useEffect } from "react";
import { clearSubmitted } from "@/lib/signup";

/** 저장된 답변을 이 브라우저의 임시 보관소에서 지웁니다. */
export default function ClearSubmitted() {
  useEffect(clearSubmitted, []);
  return null;
}
