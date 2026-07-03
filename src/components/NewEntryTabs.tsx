"use client";

import { useState } from "react";
import NewPostForm from "@/components/NewPostForm";
import NewPollForm from "@/components/NewPollForm";

export default function NewEntryTabs() {
  const [tab, setTab] = useState<"post" | "poll">("post");

  return (
    <div>
      <div className="flex gap-2 border-b border-stone-200">
        <button
          type="button"
          onClick={() => setTab("post")}
          className={`px-4 py-2 text-base font-medium ${
            tab === "post" ? "border-b-2 border-brand-700 text-brand-700" : "text-stone-500"
          }`}
        >
          Objava
        </button>
        <button
          type="button"
          onClick={() => setTab("poll")}
          className={`px-4 py-2 text-base font-medium ${
            tab === "poll" ? "border-b-2 border-brand-700 text-brand-700" : "text-stone-500"
          }`}
        >
          Anketa
        </button>
      </div>
      <div className="mt-6">{tab === "post" ? <NewPostForm /> : <NewPollForm />}</div>
    </div>
  );
}
