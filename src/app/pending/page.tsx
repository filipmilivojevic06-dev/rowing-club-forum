import { redirect } from "next/navigation";
import { requirePageUser } from "@/lib/auth";

export default async function PendingPage() {
  const user = await requirePageUser();

  if (user.status === "APPROVED") {
    redirect(user.role === "ADMIN" ? "/admin" : "/forum");
  }

  if (user.status === "REJECTED") {
    return (
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-3xl font-bold text-stone-900">Zahtev nije odobren</h1>
        <p className="mt-4 text-lg text-stone-600">
          Administrator kluba nije odobrio ovaj nalog. Ako mislite da je to greška,
          obratite se klubu direktno.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md text-center">
      <h1 className="text-3xl font-bold text-stone-900">Čeka se odobrenje</h1>
      <p className="mt-4 text-lg text-stone-600">
        Hvala na registraciji, {user.name.split(" ")[0]}. Administrator treba da
        odobri vaš nalog pre nego što možete pristupiti forumu. Navratite uskoro.
      </p>
    </div>
  );
}
