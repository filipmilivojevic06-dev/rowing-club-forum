"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { announcementSchema } from "@/lib/validation";

export type ActionState = { error?: string } | undefined;

export async function approveUserAction(userId: string) {
  await requireAdmin();
  await db.user.update({ where: { id: userId }, data: { status: "APPROVED" } });
  revalidatePath("/admin");
}

export async function rejectUserAction(userId: string) {
  await requireAdmin();
  await db.user.update({ where: { id: userId }, data: { status: "REJECTED" } });
  revalidatePath("/admin");
}

export async function createAnnouncementAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const admin = await requireAdmin();

  const parsed = announcementSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  await db.post.create({
    data: {
      type: "ANNOUNCEMENT",
      title: parsed.data.title,
      body: parsed.data.body,
      authorId: admin.id,
    },
  });

  revalidatePath("/announcements");
  revalidatePath("/admin/announcements");
}

export type ModerationResult =
  | { kind: "post"; title: string; body: string; createdAt: Date; author: { name: string; email: string } }
  | { kind: "comment"; body: string; createdAt: Date; author: { name: string; email: string } }
  | { kind: "poll"; question: string; createdAt: Date; author: { name: string; email: string } }
  | { kind: "not_found" };

/** Admin-only: reveals the real author of a post/comment/poll by ID. */
export async function lookupAuthorAction(rawId: string): Promise<ModerationResult> {
  await requireAdmin();
  const id = rawId.trim();
  if (!id) return { kind: "not_found" };

  const post = await db.post.findUnique({
    where: { id },
    include: { author: { select: { name: true, email: true } } },
  });
  if (post) {
    return { kind: "post", title: post.title, body: post.body, createdAt: post.createdAt, author: post.author };
  }

  const comment = await db.comment.findUnique({
    where: { id },
    include: { author: { select: { name: true, email: true } } },
  });
  if (comment) {
    return { kind: "comment", body: comment.body, createdAt: comment.createdAt, author: comment.author };
  }

  const poll = await db.poll.findUnique({
    where: { id },
    include: { author: { select: { name: true, email: true } } },
  });
  if (poll) {
    return { kind: "poll", question: poll.question, createdAt: poll.createdAt, author: poll.author };
  }

  return { kind: "not_found" };
}
