"use client";
import { Button } from "@/components/ui/button";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Project } from "@/generated/prisma";
import { JsonValue } from "@/generated/prisma/runtime/library";
import { useSlideStore } from "@/store/use-slide-store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  recentProject: Project[];
};

export default function RecentOpen({ recentProject }: Props) {
  const router = useRouter();
  const { setSlides } = useSlideStore();
  const handleClick = (projectId: string, sildes: JsonValue) => {
    if (!projectId || !sildes) {
      toast.error("Project not found", {
        closeButton: true,
        description: "Please try again",
      });
      return;
    }
    setSlides(JSON.parse(JSON.stringify(sildes)));
    router.push(`/presentation/${projectId}`);
  };

  if (!recentProject.length) {
    return null;
  }
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Recently Opened</SidebarGroupLabel>
      <SidebarMenu>
        {recentProject.map((item) => (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton
              asChild
              tooltip={item.title}
              className="hover:bg-primary-80"
            >
              <Button
                onClick={() => handleClick(item.id, item.slides)}
                variant="link"
                className="text-xs items-center justify-start"
              >
                <span>{item.title}</span>
              </Button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
