import { onAuthenticatedUser } from "@/actions/user";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  ///WIP: Setup the awesame Challange.
  const checkUser = await onAuthenticatedUser();
  if (!checkUser.user) {
    return redirect("/sign-in");
  }
  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-start">
          <h1 className="text-2xl font-semibold dark:text-primary backdrop-blur-lg">
            Settings
          </h1>
          <p className="text-base font-normal dark:text-secondary">
            All your settings
          </p>
        </div>
      </div>
    </div>
  );
}
