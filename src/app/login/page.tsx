import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold text-stone-900">Prijava</h1>
      <div className="mt-7">
        <LoginForm />
      </div>
      <p className="mt-6 text-center text-stone-600">
        Nemate nalog?{" "}
        <Link href="/register" className="font-medium text-brand-700 underline">
          Registrujte se
        </Link>
      </p>
    </div>
  );
}
