import { LayoutSlides } from "@/lib/types";
import { cn } from "@/lib/utils";
import React, { RefObject } from "react";
import { useDrop, useDrag } from "react-dnd";

export type PropsOnDrop = {
  type: string;
  layoutType: string;
  component: LayoutSlides;
  index?: number;
};

interface DropZoneProps {
  index: number;
  onDrop: (props: PropsOnDrop, dropIndex: number) => void;
  isEditable: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({
  index,
  onDrop,
  isEditable,
}) => {
  const [{ isOver, canDrop }, dropRef] = useDrop({
    accept: ["SLIDE", "layout"],
    drop: (item: PropsOnDrop) => {
      onDrop(item, index);
    },
    canDrop: () => isEditable,
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
      canDrop: !!monitor.canDrop(),
    }),
  });

  // if (!isEditable) return null;

  return (
    <div
      ref={dropRef as unknown as RefObject<HTMLDivElement>}
      className={cn(
        "h-4 rounded-md transition-all duration-200",
        isOver && canDrop ? "border-green-500 bg-green-100" : "border-gray-300",
        canDrop ? "border-blue-300" : ""
      )}
    >
      {isOver && canDrop && (
        <div className="h-full flex items-center justify-center text-green-600">
          Drop here
        </div>
      )}
    </div>
  );
};
