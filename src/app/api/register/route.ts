import { NextResponse } from "next/server";

import { registerSchema } from "@/src/lib/validations/auth";
import { registerSeller } from "@/src/services/register.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validatedData = registerSchema.parse(body);

    const result = await registerSeller(validatedData);

    return NextResponse.json(
      {
        success: true,
        message: "Seller registered successfully",
        data: {
          sellerId: result.seller.id,
          slug: result.seller.slug,
          email: result.user.email,
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}