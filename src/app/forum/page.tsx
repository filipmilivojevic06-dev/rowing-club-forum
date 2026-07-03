import Link from "next/link";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import PostCard from "@/components/PostCard";
import PollCard from "@/components/PollCard";

type FeedItem =
  | { kind: "post"; id: string; createdAt: Date; title: string; body: string; commentCount: number }
  | { kind: "poll"; id: string; createdAt: Date; question: string; totalVotes: number };

export default async function ForumPage() {
  const user = await getCurrentUser();
  const isAdmin = user?.role === "ADMIN";

  const [posts, polls] = await Promise.all([
    db.post.findMany({
      where: { type: "DISCUSSION" },
      include: { _count: { select: { comments: true } } },
      orderBy: { createdAt: "desc" },
      take: 40,
    }),
    db.poll.findMany({
      include: { options: { include: { _count: { select: { votes: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 40,
    }),
  ]);

  const items: FeedItem[] = [
    ...posts.map((p): FeedItem => ({
      kind: "post",
      id: p.id,
      createdAt: p.createdAt,
      title: p.title,
      body: p.body,
      commentCount: p._count.comments,
    })),
    ...polls.map((p): FeedItem => ({
      kind: "poll",
      id: p.id,
      createdAt: p.createdAt,
      question: p.question,
      totalVotes: p.options.reduce((sum, o) => sum + o._count.votes, 0),
    })),
  ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-stone-900">Forum</h1>
        <Link
          href="/forum/new"
          className="rounded-full bg-brand-700 px-5 py-2.5 text-base font-medium text-white shadow-sm hover:bg-brand-800"
        >
          Nova objava ili anketa
        </Link>
      </div>
      <p className="mt-2 text-stone-500">
        Svi objavljuju i glasaju anonimno. Budite obzirni i konstruktivni.
      </p>

      <div className="mt-7 space-y-4">
        {items.length === 0 && (
          <p className="text-stone-500">Ovde još ništa nema — budite prvi koji će objaviti.</p>
        )}
        {items.map((item) =>
          item.kind === "post" ? (
            <PostCard
              key={`post-${item.id}`}
              id={item.id}
              title={item.title}
              body={item.body}
              createdAt={item.createdAt}
              commentCount={item.commentCount}
              isAdmin={isAdmin}
            />
          ) : (
            <PollCard
              key={`poll-${item.id}`}
              id={item.id}
              question={item.question}
              createdAt={item.createdAt}
              totalVotes={item.totalVotes}
              isAdmin={isAdmin}
            />
          )
        )}
      </div>
    </div>
  );
}
