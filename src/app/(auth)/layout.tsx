import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function LayoutAuth({ children }: Props) {
  return (
    <div className="size-full min-h-screen flex items-center justify-center">
      {children}
    </div>
  );
}
