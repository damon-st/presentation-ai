import { OutlineCard } from "@/lib/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CreateAIStore = {
  outlines: OutlineCard[] | [];
  addMultipleOutlines: (outlines: OutlineCard[]) => void;
  addOutline: (outline: OutlineCard) => void;
  currentAiPrompt: string;
  setCurrentAIPrompt: (promt: string) => void;
  resetOutlines: () => void;
};

export const useCreateAIStore = create<CreateAIStore>()(
  persist(
    (set) => ({
      currentAiPrompt: "",
      outlines: [],
      addMultipleOutlines: (out) => {
        set({
          outlines: [...out],
        });
      },
      addOutline: (out) => {
        set((state) => ({
          outlines: [out, ...state.outlines],
        }));
      },
      setCurrentAIPrompt: (prot) => {
        set({
          currentAiPrompt: prot,
        });
      },
      resetOutlines: () => {
        set({
          outlines: [],
        });
      },
    }),
    {
      name: "creative-ai",
    }
  )
);
