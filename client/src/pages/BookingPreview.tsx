import { BookingFlow } from "@/components/BookingFlow";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccessibilityBadge } from "@/components/AccessibilityBadge";

export default function BookingPreview() {
  //todo: remove mock functionality
  const eventDetails = {
    title: "Art Workshop for All Abilities",
    venue: "Community Arts Center",
    description: "Join us for an inclusive art workshop designed for all abilities. Professional instructors will guide participants through various artistic techniques with adaptive tools available.",
    accessibilityFeatures: ["wheelchair" as const, "audio" as const, "visual" as const, "sensory" as const],
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="sticky top-0 z-10 bg-card border-b border-card-border p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => console.log("Go back")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      <div className="p-4 space-y-6">
        <div className="h-64 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg relative">
          <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap max-w-[calc(100%-2rem)]">
            {eventDetails.accessibilityFeatures.map((feature) => (
              <AccessibilityBadge key={feature} type={feature} />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold">{eventDetails.title}</h1>
          <p className="text-muted-foreground">{eventDetails.venue}</p>
        </div>

        <Card className="p-4 bg-muted">
          <h3 className="font-semibold mb-2">About This Event</h3>
          <p className="text-sm text-muted-foreground">{eventDetails.description}</p>
        </Card>

        <BookingFlow
          eventTitle={eventDetails.title}
          onComplete={() => console.log("Booking completed")}
        />
      </div>
    </div>
  );
}
