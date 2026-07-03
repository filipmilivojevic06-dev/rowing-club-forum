import NewEntryTabs from "@/components/NewEntryTabs";

export default function NewForumEntryPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold text-stone-900">Nova objava ili anketa</h1>
      <p className="mt-2 text-stone-500">
        Objavljuje se anonimno za ostale članove. Administrator može da otkrije autora
        samo u svrhu moderacije.
      </p>
      <div className="mt-7">
        <NewEntryTabs />
      </div>
    </div>
  );
}
