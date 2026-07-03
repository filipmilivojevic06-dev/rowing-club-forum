import Link from "next/link";
import Image from "next/image";

const typeLabels: Record<string, string> = {
  LOST: "Izgubljeno",
  FOUND: "Pronađeno",
};

const typeStyles: Record<string, string> = {
  LOST: "bg-brand-100 text-brand-700",
  FOUND: "bg-emerald-100 text-emerald-700",
};

export default function LostFoundCard({
  id,
  type,
  title,
  status,
  createdAt,
  authorName,
}: {
  id: string;
  type: "LOST" | "FOUND";
  title: string;
  status: "OPEN" | "RESOLVED";
  createdAt: Date;
  authorName: string;
}) {
  return (
    <Link
      href={`/lost-found/${id}`}
      className={`flex gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md ${
        status === "RESOLVED" ? "opacity-60" : ""
      }`}
    >
      <Image
        src={`/lost-found/${id}/image`}
        alt=""
        width={96}
        height={96}
        className="h-24 w-24 flex-shrink-0 rounded-xl object-cover"
        unoptimized
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-sm text-stone-400">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyles[type]}`}>
            {typeLabels[type]}
          </span>
          {status === "RESOLVED" && (
            <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-700">
              Rešeno
            </span>
          )}
          <span>{new Date(createdAt).toLocaleDateString()}</span>
        </div>
        <h3 className="mt-1.5 truncate text-lg font-semibold text-stone-900">{title}</h3>
        <p className="mt-1 text-sm text-stone-500">Prijavio/la {authorName}</p>
      </div>
    </Link>
  );
}
