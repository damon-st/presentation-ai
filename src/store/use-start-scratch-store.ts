import { OutlineCard } from "@/lib/types";
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

type OutlineStore = {
  outlines: OutlineCard[];
  resetOutlines: () => void;
  addOutline: (outline: OutlineCard) => void;
  addMultipleOutlines: (outles: OutlineCard[]) => void;
};

export const useScratchStore = create<OutlineStore>()(
  devtools(
    persist(
      (set) => ({
        outlines: [],
        resetOutlines: () => {
          set({ outlines: [] });
        },
        addOutline: (out) => {
          set((state) => ({
            outlines: [...state.outlines, out],
          }));
        },
        addMultipleOutlines: (out) => {
          set({ outlines: out });
        },
      }),
      { name: "scratch" }
    )
  )
);
