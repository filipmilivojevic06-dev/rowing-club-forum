import { db } from "@/lib/db";
import { approveUserAction, rejectUserAction } from "@/actions/admin";

const statusStyles: Record<string, string> = {
  APPROVED: "bg-emerald-100 text-emerald-700",
  PENDING: "bg-amber-100 text-amber-700",
  REJECTED: "bg-stone-200 text-stone-700",
};

const statusLabels: Record<string, string> = {
  APPROVED: "ODOBREN",
  PENDING: "NA ČEKANJU",
  REJECTED: "ODBIJEN",
};

export default async function AdminMembersPage() {
  const users = await db.user.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div>
      <h2 className="text-xl font-semibold text-stone-900">Svi članovi ({users.length})</h2>

      <ul className="mt-4 space-y-3">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm"
          >
            <div>
              <p className="font-medium text-stone-900">
                {user.name} {user.role === "ADMIN" && <span className="text-sm text-stone-400">(administrator)</span>}
              </p>
              <p className="text-sm text-stone-500">{user.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[user.status]}`}>
                {statusLabels[user.status]}
              </span>
              {user.role !== "ADMIN" && user.status !== "REJECTED" && (
                <form action={rejectUserAction.bind(null, user.id)}>
                  <button
                    type="submit"
                    className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
                  >
                    Ukini
                  </button>
                </form>
              )}
              {user.role !== "ADMIN" && user.status !== "APPROVED" && (
                <form action={approveUserAction.bind(null, user.id)}>
                  <button
                    type="submit"
                    className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
                  >
                    Odobri
                  </button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
