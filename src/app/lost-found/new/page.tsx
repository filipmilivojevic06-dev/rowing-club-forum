import NewLostFoundForm from "@/components/NewLostFoundForm";

export default function NewLostFoundPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold text-stone-900">Prijavi predmet</h1>
      <p className="mt-2 text-stone-500">
        Vaše ime i email će biti vidljivi ostalim članovima, da bi mogli da vas
        kontaktiraju u vezi sa predmetom.
      </p>
      <div className="mt-7">
        <NewLostFoundForm />
      </div>
    </div>
  );
}
