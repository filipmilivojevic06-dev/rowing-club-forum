"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireApprovedMember } from "@/lib/auth";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  lostFoundCommentSchema,
  lostFoundItemSchema,
} from "@/lib/validation";

export type ActionState = { error?: string } | undefined;

export async function createLostFoundItemAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const member = await requireApprovedMember();

  const parsed = lostFoundItemSchema.safeParse({
    type: formData.get("type"),
    title: formData.get("title"),
    description: formData.get("description"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) {
    return { error: "Dodajte sliku." };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(image.type)) {
    return { error: "Slika mora biti JPG, PNG, WEBP ili GIF." };
  }
  if (image.size > MAX_IMAGE_BYTES) {
    return { error: "Slika je prevelika (maksimalno 5MB)." };
  }

  const imageData = Buffer.from(await image.arrayBuffer());

  const item = await db.lostFoundItem.create({
    data: {
      type: parsed.data.type,
      title: parsed.data.title,
      description: parsed.data.description,
      imageData,
      imageType: image.type,
      authorId: member.id,
    },
  });

  revalidatePath("/lost-found");
  redirect(`/lost-found/${item.id}`);
}

export async function createLostFoundCommentAction(
  itemId: string,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const member = await requireApprovedMember();

  const parsed = lostFoundCommentSchema.safeParse({ body: formData.get("body") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Neispravan unos." };
  }

  const item = await db.lostFoundItem.findUnique({ where: { id: itemId } });
  if (!item) {
    return { error: "Ovaj oglas više ne postoji." };
  }

  await db.lostFoundComment.create({
    data: {
      itemId,
      body: parsed.data.body,
      authorId: member.id,
    },
  });

  revalidatePath(`/lost-found/${itemId}`);
}

export async function resolveLostFoundItemAction(itemId: string) {
  const member = await requireApprovedMember();

  const item = await db.lostFoundItem.findUnique({ where: { id: itemId } });
  if (!item) return;
  if (item.authorId !== member.id && member.role !== "ADMIN") return;

  await db.lostFoundItem.update({
    where: { id: itemId },
    data: { status: "RESOLVED" },
  });

  revalidatePath(`/lost-found/${itemId}`);
  revalidatePath("/lost-found");
}
