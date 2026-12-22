import Link from "next/link";
import type { ReactNode } from "react";
import ClearSubmitted from "@/components/ClearSubmitted";
import { type AnswerId, questions, resultCopy as copy } from "@/content/apply";
import { campaign } from "@/content/campaign";
import { formatDate, getResponse, type SurveyResponse } from "@/lib/responses";
import "@/styles/apply.css";

function answerOf(id: AnswerId, response: SurveyResponse) {
  if (id === "pains") return [...response.pains, response.pain_note].filter(Boolean).join(", ");
  return response[id];
}

/** /results?responseId=... 에 해당하는 신청 한 건 */
export default async function ApplyResult({ responseId }: { responseId?: string }) {
  let response: SurveyResponse | null;
  try {
    response = await getResponse(responseId);
  } catch (error) {
    console.error(error);
    return <Frame title={copy.errorTitle} body={copy.errorBody} />;
  }
  if (!response) return <Frame title={copy.emptyTitle} body={copy.emptyBody} canApply />;

  return (
    <Frame title={copy.title} body={copy.body}>
      <ClearSubmitted />
      <dl className="answers">
        {questions.map((question) => (
          <div key={question.id}>
            <dt>{question.summary}</dt>
            <dd>{answerOf(question.id, response)}</dd>
          </div>
        ))}
        <div>
          <dt>{copy.submittedAt}</dt>
          <dd>{formatDate(response.created_at)}</dd>
        </div>
      </dl>
      <p className="note">{copy.note}</p>
    </Frame>
  );
}

type FrameProps = { title: string; body: string; canApply?: boolean; children?: ReactNode };

function Frame({ title, body, canApply, children }: FrameProps) {
  return (
    <div className="apply glow">
      <header className="apply-top">
        <Link className="apply-brand" href="/">
          {campaign.brand}
        </Link>
      </header>
      <main className="step">
        <div className="step-body">
          <h1>{title}</h1>
          <p className="hint">{body}</p>
          {children}
        </div>
        <div className="step-actions">
          <Link className={canApply ? "btn back" : "btn"} href="/">
            {copy.home}
          </Link>
          {canApply && (
            <Link className="btn" href="/apply">
              {copy.emptyAction}
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
