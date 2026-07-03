import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { voteAction } from "@/actions/polls";

export default async function PollDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  const isAdmin = user?.role === "ADMIN";

  const poll = await db.poll.findUnique({
    where: { id },
    include: { options: { include: { _count: { select: { votes: true } } } } },
  });
  if (!poll || !user) notFound();

  const myVotes = await db.vote.findMany({
    where: { pollId: poll.id, userId: user.id },
    select: { optionId: true },
  });
  const myOptionIds = new Set(myVotes.map((v) => v.optionId));

  const totalVotes = poll.options.reduce((sum, o) => sum + o._count.votes, 0);
  const isClosed = poll.closesAt ? poll.closesAt < new Date() : false;
  const boundVote = voteAction.bind(null, poll.id);

  return (
    <div className="max-w-2xl">
      <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-6 shadow-sm">
        <div className="flex items-center justify-between text-sm text-stone-400">
          <span>Anketa · Anonimni član</span>
          <span>{new Date(poll.createdAt).toLocaleString()}</span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold text-stone-900">{poll.question}</h1>
        <p className="mt-1.5 text-sm text-stone-500">
          {poll.allowMultiple ? "Više izbora" : "Jedan izbor"} · {totalVotes}{" "}
          {totalVotes === 1 ? "glas" : "glasova"}
          {isClosed && " · Zatvoreno"}
        </p>
        {isAdmin && <p className="mt-2 font-mono text-[10px] text-stone-300">id: {poll.id}</p>}
      </div>

      {!isClosed && (
        <form action={boundVote} className="mt-6 space-y-3">
          {poll.options.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-5 py-3.5 shadow-sm hover:border-brand-300"
            >
              <input
                type={poll.allowMultiple ? "checkbox" : "radio"}
                name="optionId"
                value={option.id}
                defaultChecked={myOptionIds.has(option.id)}
                className="h-4 w-4 accent-brand-700"
              />
              <span className="text-base text-stone-800">{option.text}</span>
            </label>
          ))}
          <button
            type="submit"
            className="rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800"
          >
            {myOptionIds.size > 0 ? "Ažuriraj glas" : "Glasaj anonimno"}
          </button>
        </form>
      )}

      <div className="mt-7 space-y-3">
        <h2 className="text-base font-semibold text-stone-900">Rezultati</h2>
        {poll.options.map((option) => {
          const count = option._count.votes;
          const pct = totalVotes === 0 ? 0 : Math.round((count / totalVotes) * 100);
          return (
            <div key={option.id}>
              <div className="flex justify-between text-stone-700">
                <span>{option.text}</span>
                <span>
                  {count} ({pct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full rounded-full bg-stone-200">
                <div
                  className="h-2.5 rounded-full bg-brand-600"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
