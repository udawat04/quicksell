import { prisma } from "@/src/lib/db/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return Response.json({ exists: false });
  }

  const seller = await prisma.seller.findUnique({
    where: { slug },
    select: { id: true },
  });

  return Response.json({
    exists: !!seller,
  });
}