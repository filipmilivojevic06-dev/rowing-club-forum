"use client";

import { useActionState } from "react";
import { registerAction } from "@/actions/auth";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-stone-700">
          Ime i prezime
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-stone-700">
          Lozinka
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
        <p className="mt-1.5 text-sm text-stone-500">Najmanje 8 karaktera.</p>
      </div>

      {state?.error && (
        <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-brand-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand-700 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Kreiranje naloga…" : "Kreiraj nalog"}
      </button>
    </form>
  );
}
