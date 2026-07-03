"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireApprovedMember } from "@/lib/auth";
import { pollSchema } from "@/lib/validation";

export type ActionState = { error?: string } | undefined;

export async function createPollAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const member = await requireApprovedMember();

  const options = formData
    .getAll("option")
    .map((value) => String(value))
    .filter((value) => value.trim().length > 0);

  const parsed = pollSchema.safeParse({
    question: formData.get("question"),
    allowMultiple: formData.get("allowMultiple") === "on",
    options,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  const poll = await db.poll.create({
    data: {
      question: parsed.data.question,
      allowMultiple: parsed.data.allowMultiple,
      authorId: member.id,
      options: {
        create: parsed.data.options.map((text) => ({ text })),
      },
    },
  });

  revalidatePath("/forum");
  redirect(`/forum/poll/${poll.id}`);
}

export async function voteAction(pollId: string, formData: FormData) {
  const member = await requireApprovedMember();

  const poll = await db.poll.findUnique({
    where: { id: pollId },
    include: { options: true },
  });
  if (!poll) return;

  if (poll.closesAt && poll.closesAt < new Date()) return;

  const validOptionIds = new Set(poll.options.map((o) => o.id));
  const selected = formData
    .getAll("optionId")
    .map((value) => String(value))
    .filter((id) => validOptionIds.has(id));

  if (selected.length === 0) return;
  if (!poll.allowMultiple && selected.length > 1) return;

  await db.$transaction([
    db.vote.deleteMany({ where: { pollId, userId: member.id } }),
    db.vote.createMany({
      data: selected.map((optionId) => ({ pollId, optionId, userId: member.id })),
    }),
  ]);

  revalidatePath(`/forum/poll/${pollId}`);
  revalidatePath("/forum");
}
