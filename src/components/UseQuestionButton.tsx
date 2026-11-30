"use client";

import { useRouter } from "next/navigation";
import { shortlistStore, useShortlist } from "@/lib/useShortlist";

/**
 * Saves the company if needed, puts the brief's question into an empty
 * "What do I still need to check?" note, and jumps to that note once.
 */
export function UseQuestionButton({ ticker, name, question }: { ticker: string; name: string; question: string }) {
  const { ready } = useShortlist();
  const router = useRouter();

  function applyQuestion() {
    if (shortlistStore.adoptQuestion(ticker, question) === null) return;
    router.push("/shortlist");
  }

  return (
    <button type="button" className="button button--quiet" onClick={applyQuestion} disabled={!ready}>
      Use this question<span className="visually-hidden"> in your {name} shortlist note</span>
    </button>
  );
}
