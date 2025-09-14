import { cn } from "@/lib/utils";
import { useSlideStore } from "@/store/use-slide-store";

type Props = {
  code?: string;
  languague?: string;
  onChange: (newCode: string) => void;
  className?: string;
};

export default function CodeBlock({
  onChange,
  className,
  code,
  languague,
}: Props) {
  const { currentTheme } = useSlideStore();
  return (
    <pre
      className={cn("p-4 rounded-lg overflow-x-auto", className)}
      style={{
        backgroundColor: currentTheme.accentColor + "20",
      }}
    >
      <code className={`languague-${languague}`}>
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          className="size-full bg-transparent outline-none font-mono"
          style={{ color: currentTheme.fontColor }}
        ></textarea>
      </code>
    </pre>
  );
}
