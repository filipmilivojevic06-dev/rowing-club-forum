import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold text-stone-900">Kreiraj nalog</h1>
      <p className="mt-2 text-stone-600">
        Administrator će pregledati vaš zahtev pre nego što dobijete pristup forumu.
      </p>
      <div className="mt-7">
        <RegisterForm />
      </div>
      <p className="mt-6 text-center text-stone-600">
        Već imate nalog?{" "}
        <Link href="/login" className="font-medium text-brand-700 underline">
          Prijavite se
        </Link>
      </p>
    </div>
  );
}
