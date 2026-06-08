import bcrypt from "bcryptjs";

import { prisma } from "@/src/lib/db/prisma";

import { RegisterInput } from "@/src/lib/validations/auth";

export async function registerSeller(data: RegisterInput) {
  const { storeName, slug, email, password } = data;

  // Check email

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Check slug

  const existingSeller = await prisma.seller.findUnique({
    where: {
      slug,
    },
  });

  if (existingSeller) {
    throw new Error("Store slug already exists");
  }

  // Hash password

  const hashedPassword = await bcrypt.hash(password, 10);

  // Transaction

  const result = await prisma.$transaction(async (tx) => {
    const seller = await tx.seller.create({
      data: {
        name: storeName,
        slug,
      },
    });

    const user = await tx.user.create({
      data: {
        email,
        password: hashedPassword,
        role: "SELLER",
        sellerId: seller.id,
      },
    });

    return {
      seller,
      user,
    };
  });

  return result;
}