"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireApprovedMember } from "@/lib/auth";
import { commentSchema, postSchema } from "@/lib/validation";

export type ActionState = { error?: string } | undefined;

export async function createPostAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const member = await requireApprovedMember();

  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  const post = await db.post.create({
    data: {
      type: "DISCUSSION",
      title: parsed.data.title,
      body: parsed.data.body,
      authorId: member.id,
    },
  });

  revalidatePath("/forum");
  redirect(`/forum/post/${post.id}`);
}

export async function createCommentAction(
  postId: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const member = await requireApprovedMember();

  const parsed = commentSchema.safeParse({ body: formData.get("body") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  const post = await db.post.findUnique({ where: { id: postId } });
  if (!post) {
    return { error: "Ova objava više ne postoji." };
  }

  await db.comment.create({
    data: {
      postId,
      body: parsed.data.body,
      authorId: member.id,
    },
  });

  revalidatePath(`/forum/post/${postId}`);
}
