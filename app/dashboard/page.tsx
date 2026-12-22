import type { Metadata } from "next";
import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import DashboardAccess from "@/components/DashboardAccess";
import { dashboardCopy as copy } from "@/content/apply";
import { canViewDashboard } from "@/lib/dashboard-access";
import { listResponses, type SurveyResponse } from "@/lib/responses";
import "@/styles/dashboard.css";

export const metadata: Metadata = { title: copy.metaTitle, robots: { index: false } };

async function Content() {
  if (!(await canViewDashboard())) return <DashboardAccess />;

  let responses: SurveyResponse[] | null = null;
  try {
    responses = await listResponses();
  } catch (error) {
    console.error(error);
  }
  if (!responses) {
    return (
      <div className="board-message">
        <h1>{copy.errorTitle}</h1>
        <p>{copy.errorBody}</p>
      </div>
    );
  }
  return <Dashboard responses={responses} />;
}

export default function DashboardPage() {
  return (
    <main className="board">
      <Suspense fallback={null}>
        <Content />
      </Suspense>
    </main>
  );
}
