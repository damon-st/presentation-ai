export const dynamic = "force-dynamic";
import { onAuthenticatedUser } from "@/actions/user";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default async function ProtectLayout({ children }: Props) {
  const auth = await onAuthenticatedUser();
  if (!auth.user) return redirect("/sign-in");
  return <div className="size-full min-h-screen">{children}</div>;
}
