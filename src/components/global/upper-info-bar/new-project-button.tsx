"use client";

import { Button } from "@/components/ui/button";
import { User } from "@/generated/prisma";
import { PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  user: User;
};

export default function NewProjectButton({ user }: Props) {
  //WIP: Push hanlde click needs completion create project
  const router = useRouter();
  return (
    <Button
      className="rounded-lg font-semibold"
      disabled={!user.subscription}
      onClick={() => router.push("/create-page")}
    >
      <PlusIcon />
      New Project
    </Button>
  );
}
