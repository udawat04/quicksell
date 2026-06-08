import { notFound } from "next/navigation";
import { prisma } from "@/src/lib/db/prisma";
import SellerStorefront from "@/src/components/seller/SellerStorefront";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!slug) return notFound();

  const seller = await prisma.seller.findUnique({
    where: {
      slug,
    },
  });

  if (!seller) return notFound();

  return (
    <SellerStorefront
      tenantName={seller.name}
      tenantSlug={seller.slug}
    />
  );
}