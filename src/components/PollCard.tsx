import Link from "next/link";

export default function PollCard({
  id,
  question,
  createdAt,
  totalVotes,
  isAdmin,
}: {
  id: string;
  question: string;
  createdAt: Date;
  totalVotes: number;
  isAdmin: boolean;
}) {
  return (
    <Link
      href={`/forum/poll/${id}`}
      className="block rounded-2xl border border-brand-200 bg-brand-50/40 p-5 shadow-sm transition hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between text-sm text-stone-400">
        <span>Anketa · Anonimni član</span>
        <span>{new Date(createdAt).toLocaleDateString()}</span>
      </div>
      <h3 className="mt-1.5 text-lg font-semibold text-stone-900">{question}</h3>
      <p className="mt-2 text-sm text-stone-500">
        {totalVotes} {totalVotes === 1 ? "glas" : "glasova"} do sada
      </p>
      {isAdmin && <p className="mt-1 font-mono text-[10px] text-stone-300">id: {id}</p>}
    </Link>
  );
}
