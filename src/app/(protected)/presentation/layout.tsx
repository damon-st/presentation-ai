import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function LayoutPresentation({ children }: Props) {
  return <div className="size-full overflow-x-hidden">{children}</div>;
}
