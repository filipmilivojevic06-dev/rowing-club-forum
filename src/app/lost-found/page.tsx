import Link from "next/link";
import { db } from "@/lib/db";
import { requirePageApprovedMember } from "@/lib/auth";
import LostFoundCard from "@/components/LostFoundCard";

export default async function LostFoundPage() {
  await requirePageApprovedMember();

  const items = await db.lostFoundItem.findMany({
    include: { author: { select: { name: true } } },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-stone-900">Izgubljeno i nađeno</h1>
        <Link
          href="/lost-found/new"
          className="rounded-full bg-brand-700 px-5 py-2.5 text-base font-medium text-white shadow-sm hover:bg-brand-800"
        >
          Prijavi predmet
        </Link>
      </div>
      <p className="mt-2 text-stone-500">
        Izgubili ste ili ste pronašli nešto u klubu? Objavite sliku da se predmet
        vrati pravom vlasniku.
      </p>

      <div className="mt-7 space-y-3">
        {items.length === 0 && (
          <p className="text-stone-500">Trenutno nema prijavljenih predmeta.</p>
        )}
        {items.map((item) => (
          <LostFoundCard
            key={item.id}
            id={item.id}
            type={item.type}
            title={item.title}
            status={item.status}
            createdAt={item.createdAt}
            authorName={item.author.name}
          />
        ))}
      </div>
    </div>
  );
}
