import { Project } from "@/generated/prisma";
import { ContentItem, Slide, Theme } from "@/lib/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
interface SlideState {
  slides: Slide[];
  project: Project | null;
  currentTheme: Theme;
  currentSlide: number;
  removeSlide: (id: string) => void;
  setSlides: (slides: Slide[]) => void;
  setProject: (value: Project) => void;
  setCurrentTheme: (theme: Theme) => void;
  getOrderedSlides: () => Slide[];
  reorderSlides: (fromIndex: number, toIndex: number) => void;
  addSlideAtIndex: (slide: Slide, index: number) => void;
  updateContentItem: (
    slideId: string,
    contentId: string,
    newContent: string | string[] | string[][]
  ) => void;
  setCurrentSlide: (index: number) => void;
  addComponetInSlide: (
    slideId: string,
    item: ContentItem,
    parentId: string,
    index: number
  ) => void;
}

const defaultTheme: Theme = {
  name: "default",
  fontFamily: "'Inter', sans-serif",
  fontColor: "#333333",
  backgroundColor: "#f0f0f0",
  slideBackgroundColor: "#ffffff",
  accentColor: "#3b82f6",
  type: "light",
};

export const useSlideStore = create(
  persist<SlideState>(
    (set, get) => ({
      project: null,
      slides: [],
      setSlides: (slides: Slide[]) =>
        set({
          slides,
        }),
      setProject: (project) => set({ project }),
      currentTheme: defaultTheme,
      setCurrentTheme: (theme) =>
        set({
          currentTheme: theme,
        }),
      getOrderedSlides: () => {
        const state = get();
        return [...state.slides].sort((a, b) => a.slideOrder - b.slideOrder);
      },
      reorderSlides: (fromIndex, toIndex) => {
        set((state) => {
          const newSlides = [...state.slides];
          const [removed] = newSlides.splice(fromIndex, 1);
          newSlides.splice(toIndex, 0, removed);
          return {
            slides: newSlides.map((slide, index) => ({
              ...slide,
              slideOrder: index,
            })),
          };
        });
      },
      currentSlide: 0,
      removeSlide: (id) => {
        set((state) => ({
          slides: state.slides.filter((e) => e.id !== id),
        }));
      },
      addSlideAtIndex: (slide, index) => {
        set((state) => {
          const newSlides = [...state.slides];
          newSlides.splice(index, 0, { ...slide, id: uuidv4() });
          newSlides.forEach((s, i) => {
            s.slideOrder = i;
          });
          return {
            slides: newSlides,
            currentSlide: index,
          };
        });
      },
      setCurrentSlide: (index) => set({ currentSlide: index }),
      updateContentItem(
        slideId: string,
        contentId: string,
        newContent: string | string[] | string[][]
      ) {
        set((state) => {
          const updateContentRecursively = (item: ContentItem): ContentItem => {
            if (item.id == contentId) {
              return { ...item, content: newContent };
            }
            if (
              Array.isArray(item.content) &&
              item.content.every((i) => typeof i !== "string")
            ) {
              return {
                ...item,
                content: item.content.map((subItem) => {
                  if (typeof subItem !== "string") {
                    return updateContentRecursively(subItem as ContentItem);
                  }
                  return subItem;
                }),
              };
            }
            return item;
          };
          return {
            slides: state.slides.map((slide) => {
              return slide.id === slideId
                ? {
                    ...slide,
                    content: updateContentRecursively(slide.content),
                  }
                : slide;
            }),
          };
        });
      },
      addComponetInSlide: (
        slideId: string,
        item: ContentItem,
        parentId: string,
        index: number
      ) => {
        set((state) => {
          const updatedSlides = state.slides.map((slide) => {
            if (slide.id === slideId) {
              const updateContentRecursively = (
                content: ContentItem
              ): ContentItem => {
                if (content.id === parentId && Array.isArray(content.content)) {
                  const updatedContent = [...content.content];
                  updatedContent.splice(index, 0, item);
                  return {
                    ...content,
                    content: updatedContent as unknown as string[],
                  };
                }
                return content;
              };
              return {
                ...slide,
                content: updateContentRecursively(slide.content),
              };
            }
            return slide;
          });
          return {
            slides: updatedSlides,
          };
        });
      },
    }),
    {
      name: "slides-storage",
    }
  )
);
