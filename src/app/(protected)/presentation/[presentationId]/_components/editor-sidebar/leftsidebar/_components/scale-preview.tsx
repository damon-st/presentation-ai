import { Slide } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useSlideStore } from "@/store/use-slide-store";
import { MasterRecursiveComponent } from "../../../editor/master-recursive-component";

type Props = {
  slide: Slide;
  isActive: boolean;
  index: number;
};

export default function ScalePreview({ index, isActive, slide }: Props) {
  const { currentTheme } = useSlideStore();
  return (
    <div
      className={cn(
        "w-full relative aspect-video rounded-lg overflow-hidden transition-all duration-200 p-2 ring-2 ring-primary-80 ring-offset-2",
        isActive
          ? "ring-2 ring-blue-500 ring-offset-2"
          : "hover:ring-2 hover:ring-gray-200 hover:ring-offset-2"
      )}
      style={{
        fontFamily: currentTheme.fontFamily,
        color: currentTheme.accentColor,
        backgroundColor: currentTheme.slideBackgroundColor,
        backgroundImage: currentTheme.gradientBackground,
      }}
    >
      <div className="scale-[0.5] origin-top-left w-[200%] h-[200%] overflow-hidden">
        <MasterRecursiveComponent
          slideId={slide.id}
          content={slide.content}
          onContentChange={() => {}}
          isPreview={true}
        />
      </div>
      <div
        style={{
          fontFamily: currentTheme.fontFamily,
          color: currentTheme.accentColor,
          backgroundColor: currentTheme.slideBackgroundColor,
          backgroundImage: currentTheme.gradientBackground,
        }}
        className="absolute bottom-2 left-2 rounded-sm shadow-sm size-5 flex in-checked: justify-center"
      >
        {index + 1}
      </div>
    </div>
  );
}
