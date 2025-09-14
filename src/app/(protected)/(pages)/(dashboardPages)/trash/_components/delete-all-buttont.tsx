"use client";
import { deleteAllProjects } from "@/actions/project";
import AlertDialogBox from "@/components/global/alert-dialog";
import { Button } from "@/components/ui/button";
import { Project } from "@/generated/prisma";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  projects: Project[];
};

export default function DeleteAllButton({ projects }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleDeleteAllProjects = async () => {
    setLoading(true);
    if (!projects || projects.length === 0) {
      setLoading(false);
      setOpen(false);
      toast.error("Error", {
        description: "Not projects found",
        closeButton: true,
      });
      return;
    }
    try {
      const res = await deleteAllProjects(projects.map((e) => e.id));
      if (res.status !== 200) {
        throw new Error(res.error ?? "Error delete project");
      }
      router.refresh();
      toast.success("Success", {
        closeButton: true,
        description: "Success delete all projects",
      });
      setOpen(false);
    } catch (error) {
      toast.error("Error", {
        closeButton: true,
        description: "Failed to delete all projects",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <AlertDialogBox
      description="This action cannot be undone. This will permanetyl delete all your projects and remove your data from our servers."
      className="bg-red-500 text-white dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700"
      onClick={handleDeleteAllProjects}
      loading={loading}
      handleOpen={() => setOpen(!open)}
      open={open}
    >
      <Button
        size={"lg"}
        className="bg-background-80 rounded-lg dark:hover:bg-background-90 text-primary font-semibold hover:text-white"
      >
        <Trash />
        Delete All
      </Button>
    </AlertDialogBox>
  );
}
