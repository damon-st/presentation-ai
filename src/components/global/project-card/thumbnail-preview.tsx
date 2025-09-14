import { MasterRecursiveComponent } from "@/app/(protected)/presentation/[presentationId]/_components/editor/master-recursive-component";
import { Slide, Theme } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Image } from "lucide-react";

type Props = {
  slide?: Slide;
  theme?: Theme;
};

export default function ThumnailPreview({ slide, theme }: Props) {
  //WIP: add a preview of the slides
  return (
    <div
      className={cn(
        "w-full relative aspect-video rounded-lg overflow-hidden transition-all duration-200 p-2"
      )}
      style={{
        fontFamily: theme?.fontFamily,
        color: theme?.accentColor,
        backgroundColor: theme?.slideBackgroundColor,
        backgroundImage: theme?.gradientBackground,
      }}
    >
      {slide ? (
        <div className="scale-[0.5] origin-top-left w-[200%] h-[200%] overflow-hidden">
          <MasterRecursiveComponent
            slideId={slide.id}
            content={slide.content}
            onContentChange={() => {}}
            isPreview
            isEditable={false}
          />
        </div>
      ) : (
        <div className="w-full h-full flex bg-gray-400 justify-center items-center">
          <Image className="size-6 text-gray-500" />
        </div>
      )}
    </div>
  );
}
