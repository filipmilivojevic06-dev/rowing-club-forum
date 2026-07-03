"use client";

import { useActionState } from "react";
import { createCommentAction } from "@/actions/forum";

export default function CommentForm({ postId }: { postId: string }) {
  const boundAction = createCommentAction.bind(null, postId);
  const [state, formAction, pending] = useActionState(boundAction, undefined);

  return (
    <form action={formAction} className="space-y-3">
      <textarea
        name="body"
        required
        rows={3}
        placeholder="Dodajte anonimni komentar…"
        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
      />
      {state?.error && (
        <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-brand-700">{state.error}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-700 px-5 py-2.5 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Objavljivanje…" : "Komentariši anonimno"}
      </button>
    </form>
  );
}
