import type { NextAuthOptions } from "next-auth";

/**
 * Shared NextAuth configuration.
 * This file is in a protected zone - changes require engineer approval.
 */
export const authOptions: NextAuthOptions = {
  providers: [
    // Add providers here (e.g., Google, GitHub, Email)
    // Example:
    // GoogleProvider({
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    // }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};

