import { Suspense } from "react";
import CreatePageSkeleton from "./_components/create-page/create-page-skeleton";
import RenderPage from "./_components/render-page";
import { onAuthenticatedUser } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function PageCreate() {
  const checkUser = await onAuthenticatedUser();
  if (!checkUser.user) {
    return redirect("/sign-in");
  }

  if (!checkUser.user.subscription) {
    return redirect("/dashboard");
  }

  return (
    <main className="size-full pt-6">
      <Suspense fallback={<CreatePageSkeleton />}>
        <RenderPage />
      </Suspense>
    </main>
  );
}
