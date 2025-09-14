import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useSlideStore } from "@/store/use-slide-store";
import { useEffect, useState } from "react";
import DraggableSlidePreview from "./_components/draggable-slider-preview";

type Props = {};

export default function LayoutPreview({}: Props) {
  const { getOrderedSlides, reorderSlides } = useSlideStore();
  const slides = getOrderedSlides();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") setLoading(false);
  }, []);

  return (
    <div className="w-72 h-full fixed left-0 top-16 border-r overflow-y-auto">
      <ScrollArea className="size-full" suppressHydrationWarning>
        {loading ? (
          <div className="w-full px-4 flex flex-col space-y-6">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : (
          <div className="p-4 pb-32 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-medium dark:text-gray-100 text-gray-500">
                SLIDES
              </h2>
              <span
                suppressHydrationWarning
                className="text-xs dark:text-gray-200 text-gray-400"
              >
                {slides?.length} slides
              </span>
            </div>
            {slides.map((slide, index) => (
              <DraggableSlidePreview
                key={slide.id || index}
                slide={slide}
                index={index}
                moveSlide={reorderSlides}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
