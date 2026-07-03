import { db } from "@/lib/db";
import { approveUserAction, rejectUserAction } from "@/actions/admin";

export default async function AdminPendingPage() {
  const pendingUsers = await db.user.findMany({
    where: { status: "PENDING" },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div>
      <h2 className="text-xl font-semibold text-stone-900">
        Zahtevi na čekanju ({pendingUsers.length})
      </h2>

      {pendingUsers.length === 0 ? (
        <p className="mt-3 text-stone-500">Trenutno nema zahteva na čekanju.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {pendingUsers.map((user) => (
            <li
              key={user.id}
              className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm"
            >
              <div>
                <p className="font-medium text-stone-900">{user.name}</p>
                <p className="text-sm text-stone-500">{user.email}</p>
              </div>
              <div className="flex gap-2">
                <form action={approveUserAction.bind(null, user.id)}>
                  <button
                    type="submit"
                    className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
                  >
                    Odobri
                  </button>
                </form>
                <form action={rejectUserAction.bind(null, user.id)}>
                  <button
                    type="submit"
                    className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
                  >
                    Odbij
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
