"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useEffect, useId, useRef, useState, useTransition } from "react";
import { saveResponse } from "@/app/actions";
import { applyCopy as copy, type Question, questions } from "@/content/apply";
import { campaign } from "@/content/campaign";
import { type Answers, firstUnanswered, updateAnswers, useAnswers } from "@/lib/signup";
import { isAnswered } from "@/lib/validate";
import "@/styles/apply.css";

/** 고른 답이 보일 만큼만 기다렸다가 다음 질문으로 넘어갑니다. */
const ADVANCE_DELAY = 280;

const stepUrl = (index: number) => `/apply?step=${index + 1}`;

/** 한 화면에 질문 하나씩 보여 주는 신청 양식. 현재 질문은 주소의 ?step= 값입니다. */
export default function SignupForm() {
  const answers = useAnswers();
  const requested = Number(useSearchParams().get("step") ?? 1) - 1;
  const router = useRouter();
  const [sending, startSending] = useTransition();
  const [saveFailed, setSaveFailed] = useState(false);

  if (!answers) return null;

  // 앞 질문을 건너뛴 주소로 들어오면 답하지 않은 첫 질문을 보여 줍니다.
  const open = firstUnanswered(answers);
  const furthest = open === -1 ? questions.length - 1 : open;
  const index = Number.isInteger(requested) ? Math.min(Math.max(requested, 0), furthest) : 0;
  const question = questions[index];
  const last = index === questions.length - 1;

  function goNext() {
    if (!last) {
      window.history.pushState(null, "", stepUrl(index + 1));
      return;
    }
    if (sending || !answers) return;
    setSaveFailed(false);
    startSending(async () => {
      const responseId = await saveResponse(answers).catch(() => null);
      if (!responseId) {
        setSaveFailed(true);
        return;
      }
      updateAnswers({ submitted: true });
      router.push(`/results?responseId=${responseId}`);
    });
  }

  return (
    <div className="apply glow">
      <header className="apply-top">
        <Link className="apply-brand" href="/">
          {campaign.brand}
        </Link>
        <span>{`${index + 1} / ${questions.length}`}</span>
        <div
          className="progress"
          role="progressbar"
          aria-label={copy.progressLabel}
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={index + 1}
        >
          <span style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>
      </header>
      <Step
        key={question.id}
        question={question}
        answers={answers}
        last={last}
        sending={sending}
        saveFailed={last && saveFailed}
        onNext={goNext}
        onBack={() =>
          index === 0 ? router.push("/") : window.history.replaceState(null, "", stepUrl(index - 1))
        }
      />
    </div>
  );
}

type StepProps = {
  question: Question;
  answers: Answers;
  last: boolean;
  sending: boolean;
  saveFailed: boolean;
  onNext: () => void;
  onBack: () => void;
};

function Step({ question, answers, last, sending, saveFailed, onNext, onBack }: StepProps) {
  const id = useId();
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    (inputRef.current ?? titleRef.current)?.focus();
    return () => window.clearTimeout(timer.current);
  }, []);

  function save(change: Partial<Answers>, advance = false) {
    window.clearTimeout(timer.current);
    updateAnswers(change);
    setError("");
    if (advance) timer.current = window.setTimeout(onNext, ADVANCE_DELAY);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    window.clearTimeout(timer.current);
    if (!isAnswered(question, answers)) {
      setError(question.error);
      inputRef.current?.focus();
    } else if (last && !answers.agreed) {
      setError(copy.consentError);
      consentRef.current?.focus();
    } else onNext();
  }

  function togglePain(option: string, none: string) {
    const { items, note } = answers.pains;
    if (option === none) {
      save({ pains: { items: [none], note: "" } }, true);
      return;
    }
    const next = items.includes(option)
      ? items.filter((item) => item !== option)
      : [...items.filter((item) => item !== none), option];
    save({ pains: { items: next, note } });
  }

  return (
    <form className="step" noValidate onSubmit={handleSubmit}>
      <div className="step-body">
        <h1 id={`${id}-title`} ref={titleRef} tabIndex={-1}>
          {question.title}
        </h1>
        {question.hint && (
          <p className="hint" id={`${id}-hint`}>
            {question.hint}
          </p>
        )}

        {question.kind === "text" && (
          <input
            ref={inputRef}
            type={question.inputType}
            autoComplete={question.autoComplete}
            placeholder={question.placeholder}
            value={String(answers[question.id])}
            onChange={(event) => save({ [question.id]: event.target.value })}
            aria-labelledby={`${id}-title`}
            aria-describedby={`${question.hint ? `${id}-hint ` : ""}${id}-error`}
            aria-invalid={error === question.error}
            maxLength={question.id === "email" ? 254 : 100}
          />
        )}

        {question.kind === "choice" && (
          <div className="options" role="group" aria-labelledby={`${id}-title`}>
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={answers[question.id] === option}
                onClick={() => save({ [question.id]: option }, true)}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {question.kind === "multi" && (
          <>
            <div className="options chips" role="group" aria-labelledby={`${id}-title`}>
              {[question.noneOption, ...question.options].map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={answers.pains.items.includes(option)}
                  onClick={() => togglePain(option, question.noneOption)}
                >
                  {option}
                </button>
              ))}
            </div>
            <label htmlFor={`${id}-note`}>{question.noteLabel}</label>
            <input
              type="text"
              maxLength={500}
              id={`${id}-note`}
              autoComplete="off"
              value={answers.pains.note}
              onChange={(event) => {
                const items = answers.pains.items.filter((item) => item !== question.noneOption);
                save({ pains: { items, note: event.target.value } });
              }}
            />
          </>
        )}

        {last && (
          <div className="consent">
            <input
              ref={consentRef}
              type="checkbox"
              id={`${id}-consent`}
              checked={answers.agreed}
              onChange={(event) => save({ agreed: event.target.checked })}
              aria-describedby={`${id}-consent-detail`}
            />
            <label htmlFor={`${id}-consent`}>{copy.consent}</label>
            <small id={`${id}-consent-detail`}>{copy.consentDetail}</small>
          </div>
        )}

        <p className="err" id={`${id}-error`} role="alert">
          {error || (saveFailed && !sending ? copy.saveError : "")}
        </p>
      </div>

      <div className="step-actions">
        <button className="btn back" type="button" onClick={onBack} disabled={sending}>
          {copy.back}
        </button>
        <button className="btn" type="submit" disabled={sending}>
          {sending ? copy.sending : last ? copy.submit : copy.next}
        </button>
      </div>
    </form>
  );
}
