"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useSlideStore } from "@/store/use-slide-store";
import { useEffect, useRef, useState, Fragment, useCallback } from "react";
import { DropZone, PropsOnDrop } from "./editor-drop-zone";
import { v4 as uuidv4 } from "uuid";
import DraggableSlide from "./editor-draggable-slide";
import { updateSlides } from "@/actions/project";
import { useSavingStore } from "@/store/use-saving-store";

type Props = {
  isEditable: boolean;
};

export default function Editor({ isEditable }: Props) {
  const {
    getOrderedSlides,
    currentSlide,
    removeSlide,
    addSlideAtIndex,
    reorderSlides,
    slides,
    project,
  } = useSlideStore();

  const orderedSlides = getOrderedSlides();

  const [loading, setLoading] = useState(true);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { onSetState, onSetSuccesAndRestart } = useSavingStore();

  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const moveSlide = (dragIndex: number, hoverIndex: number) => {
    if (!isEditable) {
      return;
    }
    reorderSlides(dragIndex, hoverIndex);
  };

  const handleRop = (item: PropsOnDrop, dropIndex: number) => {
    if (!isEditable) return;
    if (item.type == "layout") {
      addSlideAtIndex(
        {
          ...item.component,
          id: uuidv4(),
          slideOrder: dropIndex,
        },
        dropIndex
      );
    } else if (item.type == "SLIDE" && item.index !== undefined) {
      moveSlide(item.index, dropIndex);
    }
  };

  const handleDelete = (id: string) => {
    if (!isEditable) {
      return;
    }
    console.log("Deleting SLIDE", id);

    removeSlide(id);
  };

  const saveSlides = useCallback(() => {
    if (isEditable && project) {
      (async () => {
        try {
          onSetState({ status: "loading", message: "Saving changes..." });
          const res = await updateSlides(
            project.id,
            JSON.parse(JSON.stringify(slides))
          );
          if (res.status !== 200) {
            throw new Error(res.error);
          }
          onSetSuccesAndRestart();
        } catch (error) {
          onSetState({
            status: "error",
            message: `Something wrong in saving changes`,
          });
        }
      })();
    }
  }, [isEditable, project, slides]);

  useEffect(() => {
    if (slideRefs.current[currentSlide]) {
      slideRefs.current[currentSlide]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [currentSlide]);

  useEffect(() => {
    if (typeof window !== "undefined") setLoading(false);
  }, []);

  useEffect(() => {
    //if we already have a timer? cancel the timer and the create a new one
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }
    //inside the timer make the save request
    if (isEditable) {
      autoSaveTimeoutRef.current = setTimeout(() => {
        saveSlides();
      }, 2000);
    }
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [slides, isEditable, project]);

  return (
    <div className="flex-1 flex flex-col h-full max-w-3xl mx-auto px-4 mb-20">
      {loading ? (
        <div className="w-full px-4 flex flex-col space-y-6">
          <Skeleton className="h-52 w-full" />
          <Skeleton className="h-52 w-full" />
          <Skeleton className="h-52 w-full" />
        </div>
      ) : (
        <ScrollArea className="flex-1 mt-8">
          <div className="px-4 pb-4 space-y-4 pt-2">
            {isEditable && (
              <DropZone index={0} onDrop={handleRop} isEditable={isEditable} />
            )}
            {orderedSlides.map((slide, index) => (
              <Fragment key={slide.id || index}>
                <DraggableSlide
                  slide={slide}
                  index={index}
                  moveSlide={moveSlide}
                  isEditable={isEditable}
                  handleDelete={handleDelete}
                />
                {isEditable && (
                  <DropZone
                    index={index + 1}
                    onDrop={handleRop}
                    isEditable={isEditable}
                  />
                )}
              </Fragment>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
