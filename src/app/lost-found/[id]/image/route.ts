import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.status !== "APPROVED") {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const item = await db.lostFoundItem.findUnique({
    where: { id },
    select: { imageData: true, imageType: true },
  });
  if (!item) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(new Uint8Array(item.imageData), {
    headers: {
      "Content-Type": item.imageType,
      "Cache-Control": "private, max-age=3600",
    },
  });
}
