"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, Loader2, RotateCcw, Trash } from "lucide-react";
import { itemVariants } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { useCreateAIStore } from "@/store/use-create-ai-store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import CardList from "../common/card-list";
import { usePromptStore } from "@/store/use-prompt-store";
import RecentPrompts from "./recent-prompts";
import { toast } from "sonner";
import { generateCreativePrompt } from "@/actions/chatgpt";
import { OutlineCard } from "@/lib/types";
import { v4 } from "uuid";
import { createProject } from "@/actions/project";
import { useSlideStore } from "@/store/use-slide-store";
type Props = {
  onBack: () => void;
};

export default function CreateAI({ onBack }: Props) {
  const router = useRouter();
  const { prompts, addPrompt } = usePromptStore();
  const { setProject } = useSlideStore();

  const [editingCard, setEditingCard] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [noOfCards, setNoOfCards] = useState(0);
  const [editText, setEditText] = useState("");

  const {
    outlines,
    addOutline,
    addMultipleOutlines,
    resetOutlines,
    currentAiPrompt,
    setCurrentAIPrompt,
  } = useCreateAIStore();

  const resetCards = () => {
    setEditingCard(null);
    setSelectedCard(null);
    setEditText("");

    setCurrentAIPrompt("");
    resetOutlines();
  };

  const generateOutline = async () => {
    if (currentAiPrompt.trim() === "" || currentAiPrompt.trim().length < 4) {
      toast.error("Error", {
        description: "Please enter a prompt to generate an outline",
        closeButton: true,
      });
      return;
    }

    setIsGenerated(true);
    const res = await generateCreativePrompt(currentAiPrompt);
    if (res.status === 200 && res?.data?.outlines) {
      const cardsData: OutlineCard[] = [];

      res.data?.outlines?.map((out: string, idx: number) => {
        const newCard: OutlineCard = {
          id: v4(),
          title: out,
          order: idx + 1,
        };
        cardsData.push(newCard);
      });

      addMultipleOutlines(cardsData);
      setNoOfCards(cardsData.length);
      toast.success("Success", {
        description: "Outline generated successfully",
        closeButton: true,
      });
    } else {
      toast.error("Error", {
        description: "Failed to generate outline. Please reatry again",
        closeButton: true,
      });
    }
    setIsGenerated(false);
  };

  const handleGenerate = async () => {
    if (outlines.length === 0) {
      toast.error("Error", {
        description: "Please add at least one card to generate slides",
        closeButton: true,
      });
      return;
    }
    setIsGenerated(true);

    try {
      const res = await createProject(
        currentAiPrompt,
        outlines.slice(0, noOfCards)
      );
      if (res.status !== 200 || !res.data) {
        throw new Error("Unable to create project");
      }
      setProject(res.data);
      addPrompt({
        id: v4(),
        createdAt: new Date().toISOString(),
        outlines: outlines,
        title: currentAiPrompt || outlines?.[0]?.title || "Empty title",
      });
      setCurrentAIPrompt("");
      resetOutlines();
      toast.success("Success", {
        closeButton: true,
        description: "Project created successfully!",
      });
      router.push(`/presentation/${res.data.id}/select-theme`);
    } catch (error) {
      toast.error("Error", {
        description: `${error}`,
        closeButton: true,
      });
    } finally {
      setIsGenerated(false);
    }
  };

  useEffect(() => {
    setNoOfCards(outlines.length ?? 0);
  }, []);

  return (
    <motion.div
      className="space-y-6 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      initial="hidden"
      animate="visible"
    >
      <Button onClick={onBack} variant="outline" className="mb-4">
        <ChevronLeftIcon className="mr-2 size-4" />
        Back
      </Button>
      <motion.div variants={itemVariants} className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-primary">
          Generate with <span className="text-vivid">Creative AI</span>
        </h1>
        <p className="text-gray-500">Wht would like to create today?</p>
      </motion.div>
      <motion.div
        className="bg-primary/10 p-4 rounded-xl"
        variants={itemVariants}
      >
        <div className="flex flex-col sm:flex-row justify-between gap-3 items-center rounded-xl">
          <Input
            placeholder="Enter Prompt and add to the cards.."
            className="text-base sm:text-xl border-0 focus-visible:ring-0 shadow-none p-0 !bg-transparent flex-grow"
            required
            value={currentAiPrompt}
            onChange={(e) => setCurrentAIPrompt(e.target.value)}
          />
          <div className="flex items-center gap-3">
            <Select
              value={noOfCards.toString()}
              onValueChange={(value) => setNoOfCards(Number(value))}
            >
              <SelectTrigger className="w-fit gap-2 font-semibold shadow-xl">
                <SelectValue placeholder="Select number of cards" />
              </SelectTrigger>
              <SelectContent className="w-fit ">
                {outlines.length === 0 ? (
                  <SelectItem value="0" className="font-semibold">
                    No cards
                  </SelectItem>
                ) : (
                  Array.from(
                    { length: outlines.length },
                    (_, idx) => idx + 1
                  ).map((num) => (
                    <SelectItem
                      key={num}
                      value={num.toString()}
                      className="font-semibold"
                    >
                      {num} {num == 1 ? "Card" : "Cards"}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>

            <Button
              variant={"destructive"}
              onClick={resetCards}
              size={"icon"}
              aria-label="Reset Cards"
            >
              <RotateCcw className="size-4" />
            </Button>
          </div>
        </div>
      </motion.div>
      <div className="w-full flex items-center justify-center">
        <Button
          disabled={isGenerated}
          onClick={generateOutline}
          className="font-medium text-lg flex gap-2 items-center"
        >
          {isGenerated ? (
            <>
              <Loader2 className="animate-spin mr-2" /> Generating...
            </>
          ) : (
            "Generate Outline"
          )}
        </Button>
      </div>
      <CardList
        outlines={outlines}
        addOutline={addOutline}
        addMultipleOutlines={addMultipleOutlines}
        editingCard={editingCard}
        selectedCard={selectedCard}
        editText={editText}
        onEditChange={setEditText}
        onCardSelect={setSelectedCard}
        setEditText={setEditText}
        setEditingCard={setEditingCard}
        setSelectedCard={setSelectedCard}
        onCardDoubleClick={(id, title) => {
          setEditingCard(id);
          setEditText(title);
        }}
      />
      {outlines.length > 0 && (
        <Button
          className="w-full"
          onClick={handleGenerate}
          disabled={isGenerated}
        >
          {isGenerated ? (
            <>
              <Loader2 className="animate-spin mr-2" /> Generating...
            </>
          ) : (
            "Generate PPT"
          )}
        </Button>
      )}
      {prompts?.length > 0 && <RecentPrompts />}
    </motion.div>
  );
}
