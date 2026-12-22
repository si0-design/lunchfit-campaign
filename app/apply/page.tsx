import type { Metadata } from "next";
import { Suspense } from "react";
import SignupForm from "@/components/SignupForm";
import { applyCopy } from "@/content/apply";

export const metadata: Metadata = { title: applyCopy.metaTitle };

export default function ApplyPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
