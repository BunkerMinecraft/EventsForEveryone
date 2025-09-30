import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface FilterPillProps {
  label: string;
  icon?: LucideIcon;
  active?: boolean;
  onClick?: () => void;
  variant?: "default" | "primary" | "accent";
}

export function FilterPill({ label, icon: Icon, active = false, onClick, variant = "default" }: FilterPillProps) {
  const getVariantClasses = () => {
    if (active) {
      if (variant === "primary") return "bg-primary text-primary-foreground";
      if (variant === "accent") return "bg-accent text-accent-foreground";
      return "bg-secondary text-secondary-foreground";
    }
    return "bg-card text-card-foreground border border-card-border";
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className={`min-w-[100px] gap-2 h-10 px-4 ${getVariantClasses()} hover-elevate active-elevate-2`}
      data-testid={`filter-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span className="whitespace-nowrap">{label}</span>
    </Button>
  );
}
