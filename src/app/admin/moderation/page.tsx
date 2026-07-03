import ModerationLookup from "@/components/ModerationLookup";

export default function ModerationPage() {
  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold text-stone-900">Moderacija</h2>
      <p className="mt-1.5 text-stone-500">
        Objave, komentari i ankete su anonimni za ostale članove. Nalepite ID
        (prikazan sitnim tekstom ispod svake stavke kada ste prijavljeni kao
        administrator) da otkrijete ko ju je zaista napisao.
      </p>
      <div className="mt-5">
        <ModerationLookup />
      </div>
    </div>
  );
}
