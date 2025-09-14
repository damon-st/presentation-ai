import { OutlineCard } from "@/lib/types";
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

type PageI = "create" | "create-ai" | "create-scratch";

type Prompt = {
  id: string;
  createdAt: string;
  title: string;
  outlines: OutlineCard[] | [];
};

export type PromptStore = {
  page: PageI;
  setPage: (page: PageI) => void;
  prompts: Prompt[] | [];
  addPrompt: (prompt: Prompt) => void;
  removePrompt: (id: string) => void;
};

export const usePromptStore = create<PromptStore>()(
  devtools(
    persist(
      (set) => ({
        page: "create",
        prompts: [],
        setPage: (page: PageI) =>
          set({
            page: page,
          }),
        addPrompt: (promt: Prompt) =>
          set((state) => ({
            prompts: [promt, ...state.prompts],
          })),
        removePrompt: (id: string) =>
          set((state) => ({
            prompts: state.prompts.filter((v) => v.id !== id),
          })),
      }),
      {
        name: "prompts",
      }
    )
  )
);
