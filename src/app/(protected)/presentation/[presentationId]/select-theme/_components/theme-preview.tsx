"use client";
import { useSlideStore } from "@/store/use-slide-store";
import { redirect, useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAnimation } from "framer-motion";
import { Theme } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import ThemeCard from "./theme-card";
import ThemePicker from "./theme-picker";
import { themes } from "@/lib/constants";

type Props = {};

export default function ThemePreview({}: Props) {
  const params = useParams();
  const router = useRouter();
  const controls = useAnimation();
  const { project, currentTheme, setCurrentTheme } = useSlideStore();

  const [selectedTheme, setSelectedTheme] = useState<Theme>(currentTheme);

  useEffect(() => {
    if (project?.slides) {
      redirect(`/presentation/${params.presentationId}`);
    }
  }, [project?.slides]);

  useEffect(() => {
    controls.start("visible");
  }, [controls, selectedTheme]);

  const leftCardContent = (
    <div className="space-y-4">
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: selectedTheme?.accentColor + "10",
        }}
      >
        <h3
          className="text-xl font-semibold mb-4"
          style={{ color: selectedTheme?.accentColor }}
        >
          Quick Start Guide
        </h3>
        <ol
          className="list-decimal list-inside space-y-2"
          style={{
            color: selectedTheme?.accentColor,
          }}
        >
          <li>Choose a theme</li>
          <li>Customize colors and fonts</li>
          <li>Add your content</li>
          <li>Preview and publish</li>
        </ol>
      </div>
      <Button
        className="w-full h-12 text-lg font-medium"
        style={{
          backgroundColor: selectedTheme?.accentColor,
          color: selectedTheme?.accentColor,
        }}
      >
        Get Started
      </Button>
    </div>
  );

  const mainCardConent = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="rounded-xl p-6"
          style={{
            backgroundColor: selectedTheme?.accentColor + "10",
          }}
        >
          <p style={{ color: selectedTheme?.accentColor }}>
            This is a smart layout: it acts as a text box.
          </p>
        </div>
        <div
          className="rounded-xl p-6"
          style={{
            backgroundColor: selectedTheme?.accentColor + "10",
          }}
        >
          <p style={{ color: selectedTheme?.accentColor }}>
            You can get these by typing /smart
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button
          className="w-full h-12 text-lg font-medium"
          style={{
            backgroundColor: selectedTheme?.accentColor,
            color: selectedTheme?.accentColor,
          }}
        >
          Primary button
        </Button>
        <Button
          variant={"outline"}
          className="w-full h-12 text-lg font-medium"
          style={{
            backgroundColor: selectedTheme?.accentColor,
            color: selectedTheme?.accentColor,
          }}
        >
          Secondary button
        </Button>
      </div>
    </div>
  );

  const rigthCardContent = (
    <div className="space-y-4">
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: selectedTheme?.accentColor + "10",
        }}
      >
        <h3
          className="text-xl font-semibold mb-4"
          style={{
            color: selectedTheme?.accentColor,
          }}
        >
          Theme Features
        </h3>
        <ul
          className="list-disc list-inside space-y-2"
          style={{ color: selectedTheme?.accentColor }}
        >
          <li>Responsive desing</li>
          <li>Dark and light modes</li>
          <li>Custom colors schemes</li>
          <li>Accessibility optimized</li>
        </ul>
      </div>
      <Button
        variant={"outline"}
        className="w-full h-12 text-lg font-medium"
        style={{
          backgroundColor: selectedTheme?.accentColor,
          color: selectedTheme?.accentColor,
        }}
      >
        Exlore features
      </Button>
    </div>
  );

  const applyTheme = (theme: Theme) => {
    setSelectedTheme(theme);
    setCurrentTheme(theme);
  };

  return (
    <div
      className="h-screen w-full flex"
      style={{
        backgroundColor: selectedTheme?.backgroundColor,
        color: selectedTheme?.accentColor,
        fontFamily: selectedTheme?.fontFamily,
      }}
    >
      <div className="flex-grow overflow-y-auto">
        <div className="p-12 flex flex-col items-center min-h-screen">
          <Button
            variant={"outline"}
            className="mb-12 self-start"
            size={"lg"}
            style={{
              backgroundColor: selectedTheme?.accentColor + "10",
              color: selectedTheme?.accentColor,
              borderColor: selectedTheme?.accentColor + "20",
            }}
            onClick={() => router.push("/create-page")}
          >
            <ArrowLeft className="mr-2 size-5" />
            Back
          </Button>
          <div className="w-full flex justify-center items-center flex-grow">
            <ThemeCard
              controls={controls}
              content={leftCardContent}
              description="Get up and running in no time"
              theme={selectedTheme}
              title="Quick start"
              variant="left"
            />
            <ThemeCard
              controls={controls}
              content={mainCardConent}
              description="This is the main theme preview card"
              theme={selectedTheme}
              title="Main Preview"
              variant="main"
            />
            <ThemeCard
              controls={controls}
              content={rigthCardContent}
              description="Discover what our themes can do"
              theme={selectedTheme}
              title="Theme Features"
              variant="right"
            />
          </div>
        </div>
      </div>
      <ThemePicker
        onSetThemeSelect={applyTheme}
        selectedTheme={selectedTheme}
        themes={themes}
      />
    </div>
  );
}
