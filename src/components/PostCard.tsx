import Link from "next/link";

export default function PostCard({
  id,
  title,
  body,
  createdAt,
  commentCount,
  isAdmin,
}: {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  commentCount: number;
  isAdmin: boolean;
}) {
  return (
    <Link
      href={`/forum/post/${id}`}
      className="block rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-center justify-between text-sm text-stone-400">
        <span>Diskusija · Anonimni član</span>
        <span>{new Date(createdAt).toLocaleDateString()}</span>
      </div>
      <h3 className="mt-1.5 text-lg font-semibold text-stone-900">{title}</h3>
      <p className="mt-1 line-clamp-2 text-stone-600">{body}</p>
      <p className="mt-2 text-sm text-stone-500">
        {commentCount} {commentCount === 1 ? "komentar" : "komentara"}
      </p>
      {isAdmin && <p className="mt-1 font-mono text-[10px] text-stone-300">id: {id}</p>}
    </Link>
  );
}
