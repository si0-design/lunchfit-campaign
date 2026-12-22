"use client";

import { useActionState } from "react";
import { openDashboard } from "@/app/actions";
import { dashboardCopy as copy } from "@/content/apply";

export default function DashboardAccess() {
  const [error, action, pending] = useActionState(openDashboard, "");

  return (
    <form className="board-message" action={action}>
      <h1>{copy.codeTitle}</h1>
      <p>{copy.codeBody}</p>
      <label htmlFor="code">{copy.codeLabel}</label>
      <input
        type="password"
        id="code"
        name="code"
        required
        autoComplete="current-password"
        aria-describedby="code-error"
      />
      <p className="board-error" id="code-error" role="alert">
        {error}
      </p>
      <button className="btn" type="submit" disabled={pending}>
        {copy.codeAction}
      </button>
    </form>
  );
}
