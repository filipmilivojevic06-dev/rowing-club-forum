"use client";

import { useActionState, useState } from "react";
import { createLostFoundItemAction } from "@/actions/lostfound";

export default function NewLostFoundForm() {
  const [state, formAction, pending] = useActionState(createLostFoundItemAction, undefined);
  const [preview, setPreview] = useState<string | null>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setPreview(null);
      return;
    }
    setPreview(URL.createObjectURL(file));
  }

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <span className="block text-sm font-medium text-stone-700">Vrsta oglasa</span>
        <div className="mt-1.5 flex gap-4">
          <label className="flex items-center gap-2 text-base text-stone-800">
            <input type="radio" name="type" value="LOST" defaultChecked className="accent-brand-700" />
            Izgubio/la sam nešto
          </label>
          <label className="flex items-center gap-2 text-base text-stone-800">
            <input type="radio" name="type" value="FOUND" className="accent-brand-700" />
            Pronašao/la sam nešto
          </label>
        </div>
      </div>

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
          placeholder="npr. Crna jakna Nike"
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-stone-700">
          Opis
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Gde i kada je izgubljeno/pronađeno, prepoznatljivi detalji…"
          className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-base focus:border-brand-600 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium text-stone-700">
          Slika
        </label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          required
          onChange={handleImageChange}
          className="mt-1.5 block w-full text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100"
        />
        <p className="mt-1.5 text-sm text-stone-500">JPG, PNG, WEBP ili GIF, maksimalno 5MB.</p>
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Pregled slike" className="mt-3 h-40 w-40 rounded-xl object-cover" />
        )}
      </div>

      {state?.error && (
        <p className="rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-brand-700">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Objavljivanje…" : "Objavi oglas"}
      </button>
    </form>
  );
}
