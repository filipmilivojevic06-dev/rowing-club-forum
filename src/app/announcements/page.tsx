import { db } from "@/lib/db";
import { requirePageApprovedMember } from "@/lib/auth";

export default async function AnnouncementsPage() {
  await requirePageApprovedMember();

  const announcements = await db.post.findMany({
    where: { type: "ANNOUNCEMENT" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-stone-900">Obaveštenja</h1>
      <p className="mt-2 text-stone-500">Zvanične vesti i obaveštenja kluba.</p>

      <div className="mt-7 space-y-4">
        {announcements.length === 0 && (
          <p className="text-stone-500">Još nema obaveštenja.</p>
        )}
        {announcements.map((a) => (
          <article key={a.id} className="rounded-2xl bg-brand-700 p-6 text-white shadow-sm">
            <div className="flex items-center justify-between text-sm text-brand-200">
              <span>Obaveštenje kluba</span>
              <span>{new Date(a.createdAt).toLocaleString()}</span>
            </div>
            <h2 className="mt-1.5 text-xl font-semibold">{a.title}</h2>
            <p className="mt-2.5 whitespace-pre-wrap text-lg text-brand-50">{a.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
