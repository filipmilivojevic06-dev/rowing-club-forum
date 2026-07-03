import { requirePageApprovedMember } from "@/lib/auth";

export default async function LostFoundLayout({ children }: { children: React.ReactNode }) {
  await requirePageApprovedMember();
  return <>{children}</>;
}
