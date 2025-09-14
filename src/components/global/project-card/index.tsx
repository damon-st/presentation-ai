"use client";
import { JsonValue } from "@/generated/prisma/runtime/library";
import { itemVariants, themes } from "@/lib/constants";
import { useSlideStore } from "@/store/use-slide-store";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import ThumnailPreview from "./thumbnail-preview";
import { useMemo, useState } from "react";
import { timeAgo } from "@/lib/utils";
import AlertDialogBox from "../alert-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { deleteProject, recoverProject } from "@/actions/project";
type Props = {
  projectId: string;
  title: string;
  createdAt: string;
  isDelete?: boolean;
  slideData: JsonValue;
  themeName: string;
};

export default function ProjectCard({
  createdAt,
  projectId,
  slideData,
  title,
  isDelete,
  themeName,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setSlides } = useSlideStore();

  const slide = useMemo(() => {
    return JSON.parse(JSON.stringify(slideData));
  }, [slideData]);

  const handleNavigation = () => {
    setSlides(slide);
    router.push(`/presentation/${projectId}`);
  };

  const theme = themes.find((theme) => theme.name === themeName) || themes[0];

  const handleRecover = async () => {
    setLoading(true);
    if (!projectId) {
      setLoading(false);
      toast.error("Error Project not found", {
        description: "Project not found",
        closeButton: true,
      });
      return;
    }
    try {
      const res = await recoverProject(projectId);
      if (res.status !== 200) {
        toast.error("Oppse!", {
          description: res.error ?? "Unkwon error",
          closeButton: true,
        });
        setLoading(false);
        return;
      }
      setOpen(false);
      router.refresh();
      toast.success("Success", {
        description: "Project recovered successfully",
        closeButton: true,
      });
    } catch (error) {
      toast.error("Ups something wenth wrong", {
        description: `Something went wrong. Please contact support.`,
        closeButton: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    if (!projectId) {
      setLoading(false);
      toast.error("Error Project not found", {
        description: "Project not found",
        closeButton: true,
      });
      return;
    }
    try {
      const res = await deleteProject(projectId);
      if (res.status !== 200) {
        toast.error("Oppse!", {
          description: res.error ?? "Unkwon error",
          closeButton: true,
        });
        setLoading(false);
        return;
      }
      setOpen(false);
      router.refresh();
      toast.success("Success", {
        description: "Project delete successfully",
        closeButton: true,
      });
    } catch (error) {
      toast.error("Ups something wenth wrong", {
        description: `Something went wrong. Please contact support.`,
        closeButton: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      className={`group w-full flex flex-col gap-y-3 rounded-xl p-3 transition-colors ${
        !isDelete && "hover:bg-muted/50"
      }`}
    >
      <div
        onClick={handleNavigation}
        className="relative aspect-[16/10] overflow-hidden rounded-lg cursor-pointer"
      >
        {/* WIP: ADD THE SLIDE DATA */}
        <ThumnailPreview theme={theme} slide={slide?.[0]} />
      </div>
      <div className="w-full">
        <div className="space-y-1">
          <h3 className="font-semibold text-base text-primary line-clamp-1">
            {title || "Empty Title"}
          </h3>
          <div className="flex w-full justify-baseline items-center gap-2">
            <p
              className="text-sm text-muted-foreground"
              suppressHydrationWarning
            >
              {timeAgo(createdAt)}
            </p>
            {isDelete ? (
              <AlertDialogBox
                loading={loading}
                className="bg-green-500 text-white dark:bg-green-600 hover:bg-green-600 dark:hover:bg-green-700"
                description="This will recover your project and restore your data."
                open={open}
                handleOpen={() => setOpen(!open)}
                onClick={handleRecover}
              >
                <Button
                  size={"sm"}
                  variant={"ghost"}
                  className="bg-background-80 dark:hover:bg-background-80"
                  disabled={loading}
                >
                  Recover
                </Button>
              </AlertDialogBox>
            ) : (
              <AlertDialogBox
                loading={loading}
                className="bg-red-500 text-white dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700"
                description="This will delete your project and send to trash."
                open={open}
                handleOpen={() => setOpen(!open)}
                onClick={handleDelete}
              >
                <Button
                  size={"sm"}
                  variant={"ghost"}
                  className="bg-background-80 dark:hover:bg-background-80"
                  disabled={loading}
                >
                  Delete
                </Button>
              </AlertDialogBox>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
