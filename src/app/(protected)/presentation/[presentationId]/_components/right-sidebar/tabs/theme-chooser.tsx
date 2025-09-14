import { updateTheme } from "@/actions/project";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { themes } from "@/lib/constants";
import { Theme } from "@/lib/types";
import { useSavingStore } from "@/store/use-saving-store";
import { useSlideStore } from "@/store/use-slide-store";
import { useTheme } from "next-themes";
import { toast } from "sonner";

export default function ThemeChooser() {
  const { currentTheme, setCurrentTheme, project } = useSlideStore();
  const { setTheme } = useTheme();
  const { onSetState, onSetSuccesAndRestart } = useSavingStore();

  const handleThemeChange = async (theme: Theme) => {
    if (!project) {
      toast.error("Error", {
        closeButton: true,
        description: "Failed to update theme",
      });
      return;
    }
    setTheme(theme.type);
    setCurrentTheme(theme);

    try {
      onSetState({ status: "loading", message: "Updating theme" });
      const res = await updateTheme(project.id, theme.name);
      if (res.status != 200) {
        throw new Error(res.error ?? "Failed update");
      }
      onSetSuccesAndRestart();
      toast.success("Success", {
        description: "Update theme",
        closeButton: true,
      });
    } catch (error) {
      onSetState({ status: "error", message: "Error updating" });
      toast.error("Error", {
        closeButton: true,
        description: "Failed to update theme in tho server",
      });
    }
  };

  return (
    <ScrollArea className="h-[400px]">
      <div className="mb-4 text-center font-bold">Themes</div>
      <div className="flex flex-col space-y-4">
        {themes.map((theme) => (
          <Button
            onClick={() => handleThemeChange(theme)}
            key={theme.name}
            variant={currentTheme.name === theme.name ? "default" : "outline"}
            className="flex flex-col items-center justify-start px-4 w-full h-auto"
            style={{
              fontFamily: theme.fontFamily,
              color: theme.fontColor,
              background: theme.gradientBackground || theme.backgroundColor,
            }}
          >
            <div className="flex w-full items-center justify-between">
              <span className="text-xl font-black">{theme.name}</span>

              <div
                className="size-3 rounded-full"
                style={{ backgroundColor: theme.accentColor }}
              />
            </div>
            <div
              className="space-y-1 w-full"
              style={{ color: theme.accentColor }}
            >
              Title
            </div>
            <div className="text-base opacity-80">
              Body & <span style={{ color: theme.accentColor }}>Link</span>
            </div>
          </Button>
        ))}
      </div>
    </ScrollArea>
  );
}
