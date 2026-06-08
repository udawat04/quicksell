import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import { prisma } from "../db/prisma";

export const authConfig = {
  providers: [
    // GOOGLE LOGIN
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // EMAIL PASSWORD LOGIN
    Credentials({
      name: "credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and Password are required");
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email as string,
          },
          include: {
            seller: true,
          },
        });

        if (!user) {
          throw new Error("User not found");
        }

        if (!user.password) {
          throw new Error("Please login with Google");
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Invalid password");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,

          role: user.role,

          sellerId: user.sellerId ?? undefined,
sellerSlug: user.seller?.slug ?? undefined,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt" as const,
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.role = user.role;

        token.sellerId = user.sellerId;
        token.sellerSlug = user.sellerSlug;
      }

      return token;
    },

    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id;

        session.user.role = token.role;

        session.user.sellerId = token.sellerId;
        session.user.sellerSlug = token.sellerSlug;
      }

      return session;
    },

    async signIn({ user, account }: any) {
      // GOOGLE LOGIN

      if (account?.provider === "google") {
        const existingUser = await prisma.user.findUnique({
          where: {
            email: user.email!,
          },
          include: {
            seller: true,
          },
        });

        if (!existingUser) {
          throw new Error(
            "Please register your store first before using Google Login"
          );
        }
      }

      return true;
    },
  },
};