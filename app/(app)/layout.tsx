import { AppLayout } from "@/components/layout/app-layout";
import { getCurrentUser } from "@/core/auth/getCurrentUser";
import { redirect } from "next/navigation";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  // Redirect to sign in if not authenticated
  if (!user) {
    redirect("/auth/signin");
  }

  return <AppLayout>{children}</AppLayout>;
}

