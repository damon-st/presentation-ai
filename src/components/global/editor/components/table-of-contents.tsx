import { cn } from "@/lib/utils";
import { useSlideStore } from "@/store/use-slide-store";

type Props = {
  items: string[];
  onItemClick: (id: string) => void;
  className?: string;
};

export default function TableOfContents({
  items,
  onItemClick,
  className,
}: Props) {
  const { currentTheme } = useSlideStore();
  return (
    <nav
      className={cn("space-y-2", className)}
      style={{ color: currentTheme.fontColor }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          className={cn("cursor-pointer hover:underline")}
          onClick={() => onItemClick(item)}
        >
          {item}
        </div>
      ))}
    </nav>
  );
}
