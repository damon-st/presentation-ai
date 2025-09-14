import { cn } from "@/lib/utils";
import { useSlideStore } from "@/store/use-slide-store";

type Props = {
  className?: string;
};

export default function Divider({ className }: Props) {
  const { currentTheme } = useSlideStore();
  return (
    <hr
      className={cn("my-4", className)}
      style={{
        borderColor: currentTheme.accentColor,
      }}
    />
  );
}
