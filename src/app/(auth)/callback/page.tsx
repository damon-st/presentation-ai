import { onAuthenticatedUser } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function AuthCallbackPage() {
  const auth = await onAuthenticatedUser();
  if (auth.status === 200 || auth.status === 201) {
    return redirect("/dashboard");
  } else if (
    auth.status === 403 ||
    auth.status === 400 ||
    auth.status === 500
  ) {
    return redirect("/sign-in");
  }
  return <div>AuthCallbackPage</div>;
}
