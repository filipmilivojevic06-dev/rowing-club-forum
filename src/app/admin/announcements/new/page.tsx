import AnnouncementForm from "@/components/AnnouncementForm";

export default function NewAnnouncementPage() {
  return (
    <div className="max-w-xl">
      <h2 className="text-xl font-semibold text-stone-900">Objavi obaveštenje</h2>
      <p className="mt-1.5 text-stone-500">
        Prikazuje se na stranici Obaveštenja, pripisano klubu (ne vama lično).
      </p>
      <div className="mt-5">
        <AnnouncementForm />
      </div>
    </div>
  );
}
