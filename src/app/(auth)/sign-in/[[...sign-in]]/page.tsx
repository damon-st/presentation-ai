import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <SignIn
      forceRedirectUrl={
        process.env.NEXT_PUBLIC_CLER_SIGN_IN_FORCE_REDIRECT_URL ?? "/"
      }
    />
  );
}
