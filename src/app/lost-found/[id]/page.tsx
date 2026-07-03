import Image from "next/image";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { resolveLostFoundItemAction } from "@/actions/lostfound";
import LostFoundCommentForm from "@/components/LostFoundCommentForm";

const typeLabels: Record<string, string> = {
  LOST: "Izgubljeno",
  FOUND: "Pronađeno",
};

const typeStyles: Record<string, string> = {
  LOST: "bg-brand-100 text-brand-700",
  FOUND: "bg-emerald-100 text-emerald-700",
};

export default async function LostFoundDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  const item = await db.lostFoundItem.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, name: true, email: true } },
      comments: {
        orderBy: { createdAt: "asc" },
        include: { author: { select: { name: true } } },
      },
    },
  });
  if (!item || !user) notFound();

  const canResolve =
    item.status === "OPEN" && (item.authorId === user.id || user.role === "ADMIN");
  const boundResolve = resolveLostFoundItemAction.bind(null, item.id);

  return (
    <div className="max-w-2xl">
      <div className={`rounded-2xl border border-stone-200 bg-white p-6 shadow-sm ${item.status === "RESOLVED" ? "opacity-70" : ""}`}>
        <div className="flex flex-wrap items-center gap-2 text-sm text-stone-400">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyles[item.type]}`}>
            {typeLabels[item.type]}
          </span>
          {item.status === "RESOLVED" && (
            <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-700">
              Rešeno
            </span>
          )}
          <span>{new Date(item.createdAt).toLocaleString()}</span>
        </div>

        <h1 className="mt-1.5 text-2xl font-bold text-stone-900">{item.title}</h1>

        <Image
          src={`/lost-found/${item.id}/image`}
          alt={item.title}
          width={600}
          height={600}
          className="mt-4 max-h-96 w-full rounded-xl object-contain bg-stone-50"
          unoptimized
        />

        <p className="mt-4 whitespace-pre-wrap text-lg text-stone-700">{item.description}</p>

        <p className="mt-4 text-stone-600">
          Prijavio/la{" "}
          <span className="font-medium text-stone-900">{item.author.name}</span> ·{" "}
          <a href={`mailto:${item.author.email}`} className="text-brand-700 underline">
            {item.author.email}
          </a>
        </p>

        {canResolve && (
          <form action={boundResolve} className="mt-4">
            <button
              type="submit"
              className="rounded-full border border-stone-300 px-5 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
            >
              Označi kao rešeno
            </button>
          </form>
        )}
      </div>

      <h2 className="mt-7 text-base font-semibold text-stone-900">
        {item.comments.length} {item.comments.length === 1 ? "komentar" : "komentara"}
      </h2>

      <ul className="mt-3 space-y-3">
        {item.comments.map((comment) => (
          <li key={comment.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-sm text-stone-400">
              <span>{comment.author.name}</span>
              <span>{new Date(comment.createdAt).toLocaleString()}</span>
            </div>
            <p className="mt-1.5 whitespace-pre-wrap text-stone-700">{comment.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <LostFoundCommentForm itemId={item.id} />
      </div>
    </div>
  );
}
