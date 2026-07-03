"use client";

import { useActionState } from "react";
import { createPostAction } from "@/actions/forum";

export default function NewPostForm() {
  const [state, formAction, pending] = useActionState(createPostAction, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-stone-700">
          Naslov
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          minLength={3}
          maxLength={150}
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="body" className="block text-sm font-medium text-stone-700">
          Vaša ideja, pitanje ili mišljenje
        </label>
        <textarea
          id="body"
          name="body"
          required
          rows={6}
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      {state?.error && (
        <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-brand-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Objavljivanje…" : "Objavi anonimno"}
      </button>
    </form>
  );
}
