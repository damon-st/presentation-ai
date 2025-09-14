import { create } from "zustand";

type TypeStatus = "loading" | "error" | "sucess" | "none";
type UseSavingStore = {
  status: TypeStatus;
  message: string;
  onSetState: (state: { message: string; status: TypeStatus }) => void;
  onSetSuccesAndRestart: (message?: string) => void;
};

export const useSavingStore = create<UseSavingStore>((set) => ({
  status: "none",
  message: "",
  onSetState(state) {
    set({
      ...state,
    });
  },
  onSetSuccesAndRestart(message) {
    set({ status: "sucess", message: message || "Success updating" });
    setTimeout(() => {
      set({
        status: "none",
        message: "",
      });
    }, 1000);
  },
}));
