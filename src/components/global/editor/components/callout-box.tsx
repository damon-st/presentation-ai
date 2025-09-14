import { cn } from "@/lib/utils";
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  HelpCircleIcon,
  InfoIcon,
} from "lucide-react";
import { ReactNode } from "react";

type Props = {
  type: "success" | "warning" | "info" | "question" | "caution";
  children: ReactNode;
  className?: string;
};

const icons = {
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  info: InfoIcon,
  question: HelpCircleIcon,
  caution: AlertCircleIcon,
};

const colors = {
  success: {
    bg: "bg-green-100",
    border: "border-green-500",
    text: "text-green-700",
  },
  warning: {
    bg: "bg-yellow-100",
    border: "border-yellow-500",
    text: "text-yellow-700",
  },
  info: {
    bg: "bg-blue-100",
    border: "border-blue-500",
    text: "text-blue-700",
  },
  question: {
    bg: "bg-purple-100",
    border: "border-purple-500",
    text: "text-purple-700",
  },
  caution: {
    bg: "bg-red-100",
    border: "border-red-500",
    text: "text-red-700",
  },
};

export default function CalloutBox({ children, type, className }: Props) {
  const Icon = icons[type];
  const color = colors[type];
  return (
    <div
      className={cn(
        "p-4 rounded-lg border-l-4 flex items-start",
        color.bg,
        color.border,
        color.text,
        className
      )}
    >
      <Icon className="size-5 mr-3 mt-0.5" />
      <div>{children}</div>
    </div>
  );
}
