"use client";
import { usePromptStore } from "@/store/use-prompt-store";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import CreatePage from "./create-page/create-page";
import CreateAI from "./generate-ai/create-ai";
import ScratchPage from "./scratch/scratch-page";

type Props = {};

export default function RenderPage({}: Props) {
  const router = useRouter();
  const { page, setPage } = usePromptStore();

  const handleSelectOption = (option: string) => {
    if (option == "templete") {
      router.push("/templates");
    } else if (option == "create-scratch") {
      setPage("create-scratch");
    } else {
      setPage("create-ai");
    }
  };

  const handleBack = () => setPage("create");

  const renderStep = () => {
    switch (page) {
      case "create":
        return <CreatePage onSelectOption={handleSelectOption} />;
      case "create-ai":
        return <CreateAI onBack={handleBack} />;
      case "create-scratch":
        return <ScratchPage onBack={handleBack} />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {renderStep()}
      </motion.div>
    </AnimatePresence>
  );
}
