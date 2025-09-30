import { Accessibility, Volume2, Eye, Leaf, Hand } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type AccessibilityType = "wheelchair" | "audio" | "visual" | "sensory" | "signLanguage";

interface AccessibilityBadgeProps {
  type: AccessibilityType;
  className?: string;
}

const accessibilityConfig = {
  wheelchair: {
    icon: Accessibility,
    label: "Accessibility Accessible",
    color: "bg-[hsl(220,70%,50%)]",
    textColor: "text-white",
  },
  audio: {
    icon: Volume2,
    label: "Audio Assistance",
    color: "bg-[hsl(280,60%,55%)]",
    textColor: "text-white",
  },
  visual: {
    icon: Eye,
    label: "Visual Assistance",
    color: "bg-[hsl(40,80%,55%)]",
    textColor: "text-white",
  },
  sensory: {
    icon: Leaf,
    label: "Sensory-Friendly",
    color: "bg-[hsl(160,50%,50%)]",
    textColor: "text-white",
  },
  signLanguage: {
    icon: Hand,
    label: "Sign Language",
    color: "bg-[hsl(200,65%,50%)]",
    textColor: "text-white",
  },
};

export function AccessibilityBadge({ type, className = "" }: AccessibilityBadgeProps) {
  const config = accessibilityConfig[type];
  const Icon = config.icon;

  return (
    <Badge className={`${config.color} ${config.textColor} gap-1 ${className}`} data-testid={`badge-${type}`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </Badge>
  );
}
