import type { Question } from "@/content/apply";
import type { Answers } from "@/lib/signup";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 질문 하나의 답이 채워졌는지 확인합니다. 화면과 서버가 같은 기준을 씁니다. */
export function isAnswered(question: Question, answers: Answers): boolean {
  if (question.kind === "multi") {
    return answers.pains.items.length > 0 || answers.pains.note.trim() !== "";
  }
  const value = String(answers[question.id]).trim();
  return question.id === "email" ? value.length <= 254 && EMAIL.test(value) : value !== "";
}

/** 서버에서 받은 값을 믿지 않고 다시 확인합니다. */
export function answersAreValid(questions: Question[], answers: Answers): boolean {
  if (answers?.agreed !== true || !Array.isArray(answers.pains?.items)) return false;
  const texts = [
    answers.team,
    answers.genre,
    answers.price,
    answers.volume,
    answers.email,
    answers.pains.note,
  ];
  if (texts.some((value) => typeof value !== "string")) return false;
  if (answers.team.length > 100 || answers.pains.note.length > 500) return false;
  return questions.every((question) => {
    if (!isAnswered(question, answers)) return false;
    if (question.kind === "choice") return question.options.includes(String(answers[question.id]));
    if (question.kind === "multi") {
      const allowed = [question.noneOption, ...question.options];
      return (
        new Set(answers.pains.items).size === answers.pains.items.length &&
        answers.pains.items.every((item) => allowed.includes(item))
      );
    }
    return true;
  });
}
