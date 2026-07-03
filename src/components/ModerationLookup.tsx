"use client";

import { useState, useTransition } from "react";
import { lookupAuthorAction, type ModerationResult } from "@/actions/admin";

const kindLabels: Record<string, string> = {
  post: "objava",
  comment: "komentar",
  poll: "anketa",
};

export default function ModerationLookup() {
  const [id, setId] = useState("");
  const [result, setResult] = useState<ModerationResult | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await lookupAuthorAction(id);
      setResult(res);
    });
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="ID objave, komentara ili ankete"
          className="flex-1 rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending || !id.trim()}
          className="rounded-full bg-brand-700 px-5 py-2.5 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
        >
          {pending ? "Pretraga…" : "Otkrij autora"}
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          {result.kind === "not_found" ? (
            <p className="text-stone-500">Nije pronađena objava, komentar ili anketa sa tim ID-jem.</p>
          ) : (
            <>
              <p className="font-medium text-stone-900">
                Autor: {result.author.name} ({result.author.email})
              </p>
              <p className="mt-1 text-sm text-stone-500">
                Tip: {kindLabels[result.kind]} · Objavljeno{" "}
                {new Date(result.createdAt).toLocaleString()}
              </p>
              <p className="mt-2.5 whitespace-pre-wrap text-stone-700">
                {result.kind === "post" && `${result.title}\n\n${result.body}`}
                {result.kind === "comment" && result.body}
                {result.kind === "poll" && result.question}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
