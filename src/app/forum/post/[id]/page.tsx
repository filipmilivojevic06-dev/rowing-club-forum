import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import CommentForm from "@/components/CommentForm";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  const isAdmin = user?.role === "ADMIN";

  const post = await db.post.findUnique({
    where: { id, type: "DISCUSSION" },
    include: { comments: { orderBy: { createdAt: "asc" } } },
  });
  if (!post) notFound();

  return (
    <div className="max-w-2xl">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between text-sm text-stone-400">
          <span>Diskusija · Anonimni član</span>
          <span>{new Date(post.createdAt).toLocaleString()}</span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold text-stone-900">{post.title}</h1>
        <p className="mt-3 whitespace-pre-wrap text-lg text-stone-700">{post.body}</p>
        {isAdmin && <p className="mt-2 font-mono text-[10px] text-stone-300">id: {post.id}</p>}
      </div>

      <h2 className="mt-7 text-base font-semibold text-stone-900">
        {post.comments.length} {post.comments.length === 1 ? "komentar" : "komentara"}
      </h2>

      <ul className="mt-3 space-y-3">
        {post.comments.map((comment) => (
          <li key={comment.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-sm text-stone-400">
              <span>Anonimni član</span>
              <span>{new Date(comment.createdAt).toLocaleString()}</span>
            </div>
            <p className="mt-1.5 whitespace-pre-wrap text-stone-700">{comment.body}</p>
            {isAdmin && (
              <p className="mt-1 font-mono text-[10px] text-stone-300">id: {comment.id}</p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <CommentForm postId={post.id} />
      </div>
    </div>
  );
}
