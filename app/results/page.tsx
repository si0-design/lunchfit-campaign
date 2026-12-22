import type { Metadata } from "next";
import { Suspense } from "react";
import ApplyResult from "@/components/ApplyResult";
import { resultCopy } from "@/content/apply";

export const metadata: Metadata = {
  title: resultCopy.metaTitle,
  robots: { index: false },
  referrer: "no-referrer",
};

async function Result({ searchParams }: Pick<PageProps<"/results">, "searchParams">) {
  const { responseId } = await searchParams;
  return <ApplyResult responseId={typeof responseId === "string" ? responseId : undefined} />;
}

export default function ResultsPage({ searchParams }: PageProps<"/results">) {
  return (
    <Suspense fallback={null}>
      <Result searchParams={searchParams} />
    </Suspense>
  );
}
