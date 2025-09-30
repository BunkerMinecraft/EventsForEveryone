import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AccessibilityBadge, type AccessibilityType } from "./AccessibilityBadge";
import { MapPin, Calendar, Clock } from "lucide-react";

interface EventCardProps {
  id: string;
  title: string;
  venue: string;
  date: string;
  time: string;
  price?: string;
  imageGradient: string;
  accessibilityFeatures: AccessibilityType[];
  onBook?: () => void;
}

export function EventCard({
  id,
  title,
  venue,
  date,
  time,
  price,
  imageGradient,
  accessibilityFeatures,
  onBook,
}: EventCardProps) {
  return (
    <Card className="overflow-hidden" data-testid={`card-event-${id}`}>
      <div className={`h-48 ${imageGradient} relative`}>
        <div className="absolute bottom-2 left-2 flex gap-1 flex-wrap max-w-[calc(100%-1rem)]">
          {accessibilityFeatures.slice(0, 3).map((feature) => (
            <AccessibilityBadge key={feature} type={feature} className="text-xs" />
          ))}
          {accessibilityFeatures.length > 3 && (
            <span className="text-xs bg-black/50 text-white px-2 py-1 rounded-md">
              +{accessibilityFeatures.length - 3}
            </span>
          )}
        </div>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-lg leading-snug" data-testid={`text-event-title-${id}`}>
          {title}
        </h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{time}</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2">
          {price && (
            <span className="text-lg font-bold text-primary" data-testid={`text-price-${id}`}>
              {price}
            </span>
          )}
          <Button 
            className="flex-1 bg-accent text-accent-foreground hover-elevate active-elevate-2"
            onClick={() => {
              console.log(`Booking event: ${title}`);
              onBook?.();
            }}
            data-testid={`button-book-${id}`}
          >
            Book Now
          </Button>
        </div>
      </div>
    </Card>
  );
}
