"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useSlideStore } from "@/store/use-slide-store";
import { LayoutTemplateIcon, PaletteIcon, TypeIcon } from "lucide-react";
import LayoutChooser from "./tabs/layout-chooser";
import { ScrollArea } from "@/components/ui/scroll-area";
import { component } from "@/lib/constants";
import ComponentCard from "./tabs/_components/component-preview-card";
import ThemeChooser from "./tabs/theme-chooser";

type Props = {};

export default function EditorSidebar({}: Props) {
  const { currentTheme } = useSlideStore();
  return (
    <div className="fixed top-1/2 right-0 transform -translate-y-1/2 z-10">
      <div className="rounded-xl border-r-0 border border-background-70 shadow-lg p-2 flex flex-col items-center">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"ghost"}
              size={"icon"}
              className="size-10 rounded-full"
            >
              <LayoutTemplateIcon className="size-5" />
              <span className="sr-only">Choose Layout</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            style={{
              backgroundColor: currentTheme.backgroundColor,
              color: currentTheme.fontColor,
            }}
            side="left"
            align="center"
            className="w-[480px] p-0"
          >
            <LayoutChooser />
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"ghost"}
              size={"icon"}
              className="size-10 rounded-full"
            >
              <TypeIcon className="size-5" />
              <span className="sr-only">Choose Type</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            style={{
              backgroundColor: currentTheme.backgroundColor,
              color: currentTheme.fontColor,
            }}
            side="left"
            align="center"
            className="w-[480px] p-0"
          >
            <ScrollArea className="h-[400px] overflow-y-auto">
              <div className="p-4 flex flex-col space-y-6">
                {component.map((group, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-sm font-medium text-muted-foreground px-1">
                      {group.name}
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {group.components.map((item) => (
                        <ComponentCard key={item.componentType} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"ghost"}
              size={"icon"}
              className="size-10 rounded-full"
            >
              <PaletteIcon className="size-5" />
              <span className="sr-only">Change Style</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            style={{
              backgroundColor: currentTheme.backgroundColor,
              color: currentTheme.fontColor,
            }}
            side="left"
            align="center"
            className="w-80"
          >
            <ThemeChooser />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
