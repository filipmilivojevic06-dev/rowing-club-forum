import { requirePageApprovedMember } from "@/lib/auth";

export default async function ForumLayout({ children }: { children: React.ReactNode }) {
  await requirePageApprovedMember();
  return <>{children}</>;
}
