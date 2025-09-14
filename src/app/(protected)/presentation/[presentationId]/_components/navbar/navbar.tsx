"use client";

import { Hint } from "@/components/global/hint";
import { Button } from "@/components/ui/button";
import { useSavingStore } from "@/store/use-saving-store";
import { useSlideStore } from "@/store/use-slide-store";
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  HomeIcon,
  Loader2,
  PlayIcon,
  Share,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import PresentationMode from "./presentation-mode";

type Props = {
  presentationI: string;
};

export default function Navbar({ presentationI }: Props) {
  const { currentTheme } = useSlideStore();
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const { message, status } = useSavingStore();
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/share/${presentationI}`
      );
      toast.success("Link copied", {
        closeButton: true,
        description: "The link has been capied to your clipboard",
      });
    } catch (error) {
      toast.error("Error", {
        closeButton: true,
        description: "Ups something wenth wrong!",
      });
    }
  };

  return (
    <nav
      style={{
        backgroundColor:
          currentTheme.navbarColor || currentTheme.backgroundColor,
        color: currentTheme.accentColor,
      }}
      className="fixed top-0 left-0 right-0 z-50 w-full h-16 flex justify-between items-center py-4 px-7 border-b"
    >
      <Link href={`/dashboard`} passHref>
        <Button
          style={{ backgroundColor: currentTheme.backgroundColor }}
          variant={"outline"}
          className={`flex items-center gap-2`}
        >
          <HomeIcon className="size-4" />
          <span className="hidden sm:inline">Return Home</span>
        </Button>
      </Link>
      <Link
        href={"/presentation/template-market"}
        className="text-lg font-semibold hidden sm:block"
      >
        Presentation Editor
      </Link>

      <div className="flex items-center gap-4">
        {status !== "none" && (
          <Hint text={message}>
            <Button
              style={{
                backgroundColor: currentTheme.backgroundColor,
              }}
              variant={"outline"}
            >
              {status === "loading" && (
                <Loader2 className="size-4 animate-spin" />
              )}
              {status === "error" && (
                <AlertTriangleIcon className="size-4 text-red-500 animate-pulse" />
              )}
              {status === "sucess" && <CheckCircle2Icon className="size-4 " />}
            </Button>
          </Hint>
        )}
        <Button
          style={{
            backgroundColor: currentTheme.backgroundColor,
          }}
          variant={"outline"}
          onClick={handleCopy}
        >
          <Share className="size-4" />
        </Button>
        {/* WIP: add leon sq sell templates */}
        {/* <SellTemplate/> */}
        <Button
          variant={"default"}
          className="flex items-center gap-2"
          onClick={() => setIsPresentationMode(true)}
        >
          <PlayIcon className="size-4" />
          <span className="hidden sm:inline">Present</span>
        </Button>
      </div>
      {isPresentationMode && (
        <PresentationMode onClose={() => setIsPresentationMode(false)} />
      )}
    </nav>
  );
}
