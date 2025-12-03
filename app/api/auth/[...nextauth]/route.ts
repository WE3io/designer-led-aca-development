import NextAuth from "next-auth";
import { authOptions } from "@/core/auth/config";

/**
 * NextAuth route handler.
 * This file is in a protected zone - changes require engineer approval.
 */
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

