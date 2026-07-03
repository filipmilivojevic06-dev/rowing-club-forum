"use client";

import { useActionState, useState } from "react";
import { createPollAction } from "@/actions/polls";

export default function NewPollForm() {
  const [state, formAction, pending] = useActionState(createPollAction, undefined);
  const [optionCount, setOptionCount] = useState(2);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="question" className="block text-sm font-medium text-stone-700">
          Pitanje
        </label>
        <input
          id="question"
          name="question"
          type="text"
          required
          minLength={3}
          maxLength={300}
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-stone-700">Opcije</span>
        <div className="mt-1.5 space-y-2.5">
          {Array.from({ length: optionCount }).map((_, i) => (
            <input
              key={i}
              name="option"
              type="text"
              required
              maxLength={150}
              placeholder={`Opcija ${i + 1}`}
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
            />
          ))}
        </div>
        {optionCount < 10 && (
          <button
            type="button"
            onClick={() => setOptionCount((n) => n + 1)}
            className="mt-2.5 text-sm font-medium text-brand-700 underline"
          >
            + Dodaj opciju
          </button>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-stone-700">
        <input type="checkbox" name="allowMultiple" className="rounded border-stone-300" />
        Dozvoli članovima da izaberu više od jedne opcije
      </label>

      {state?.error && (
        <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-brand-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Kreiranje…" : "Kreiraj anketu"}
      </button>
    </form>
  );
}
