import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md text-center">
      <p className="font-heading text-6xl font-bold text-brand-300">404</p>
      <h1 className="mt-3 text-3xl font-bold text-stone-900">Stranica nije pronađena</h1>
      <p className="mt-4 text-lg text-stone-600">
        Stranica koju tražite ne postoji ili je uklonjena.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-brand-700 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-brand-800"
      >
        Nazad na početnu
      </Link>
    </div>
  );
}
