"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { dashboardCopy as copy } from "@/content/apply";

export default function RefreshButton() {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <button className="btn" type="button" disabled={pending} onClick={() => start(() => router.refresh())}>
      {copy.refresh}
    </button>
  );
}
