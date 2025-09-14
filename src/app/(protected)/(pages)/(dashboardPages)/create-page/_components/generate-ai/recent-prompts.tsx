"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { containerVariants, itemVariants } from "@/lib/constants";
import { timeAgo } from "@/lib/utils";
import { useCreateAIStore } from "@/store/use-create-ai-store";
import { usePromptStore } from "@/store/use-prompt-store";
import { motion } from "framer-motion";
import { toast } from "sonner";
export default function RecentPrompts() {
  const { prompts, setPage } = usePromptStore();

  const handleEdit = (id: string) => {
    const promtp = prompts.find((v) => v.id == id);
    const { addMultipleOutlines, setCurrentAIPrompt } = useCreateAIStore();
    if (promtp) {
      setPage("create-ai");
      addMultipleOutlines(promtp.outlines);
      setCurrentAIPrompt(promtp.title);
    } else {
      toast.error("Error", {
        closeButton: true,
        description: "Prompt not found",
      });
    }
  };

  return (
    <motion.div variants={containerVariants} className="space-y-4 !mt-20">
      <motion.h2
        variants={itemVariants}
        className="text-2xl font-semibold text-center"
      >
        Your Recent Prompts
      </motion.h2>
      <motion.div
        variants={containerVariants}
        className="space-y-2 w-full lg:max-w-[80%] mx-auto"
      >
        {prompts.map((promp, i) => (
          <motion.div key={`${promp.id}-${i}`} variants={itemVariants}>
            <Card className="p-4 flex items-center justify-between hover:bg-accent/50 transition-colors duration-300">
              <div className="max-w-[70%]">
                <h3 className="font-semibold text-xl line-clamp-1">
                  {promp.title}
                </h3>
                <p className="font-semibold text-sm text-muted-foreground">
                  {timeAgo(promp?.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-vivid">Creative AI</span>
                <Button
                  variant={"default"}
                  size={"sm"}
                  className="rounded-xl bg-primary-20 dark:hover:bg-gray-700 hover:bg-gray-200 text-primary"
                  onClick={() => handleEdit(promp.id)}
                >
                  Edit
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
