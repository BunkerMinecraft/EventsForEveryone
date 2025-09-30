import { useState } from "react";
import { EventCard } from "@/components/EventCard";
import { FilterPill } from "@/components/FilterPill";
import { MapPin, Calendar, DollarSign, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("nearby");

  //todo: remove mock functionality
  const mockEvents = [
    {
      id: "1",
      title: "Adaptive Yoga & Meditation",
      venue: "Wellness Center Downtown",
      date: "Oct 12, 2025",
      time: "10:00 AM",
      price: "Free",
      imageGradient: "bg-gradient-to-br from-blue-400 to-cyan-500",
      accessibilityFeatures: ["wheelchair" as const, "sensory" as const],
    },
    {
      id: "2",
      title: "Art Workshop for All Abilities",
      venue: "Community Arts Center",
      date: "Oct 15, 2025",
      time: "2:00 PM",
      price: "$25",
      imageGradient: "bg-gradient-to-br from-purple-400 to-pink-500",
      accessibilityFeatures: ["wheelchair" as const, "audio" as const, "visual" as const, "sensory" as const],
    },
    {
      id: "3",
      title: "Accessible Movie Night",
      venue: "Riverside Cinema",
      date: "Oct 18, 2025",
      time: "7:00 PM",
      price: "$15",
      imageGradient: "bg-gradient-to-br from-amber-400 to-orange-500",
      accessibilityFeatures: ["wheelchair" as const, "audio" as const, "signLanguage" as const],
    },
  ];

  return (
    <div className="pb-20">
      <div className="bg-card border-b border-card-border sticky top-0 z-10">
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Welcome back!</h1>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
            <Button size="icon" variant="ghost" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            <FilterPill
              label="Nearby"
              icon={MapPin}
              active={activeFilter === "nearby"}
              onClick={() => setActiveFilter("nearby")}
              variant="primary"
            />
            <FilterPill
              label="Today"
              icon={Calendar}
              active={activeFilter === "today"}
              onClick={() => setActiveFilter("today")}
            />
            <FilterPill
              label="Free"
              icon={DollarSign}
              active={activeFilter === "free"}
              onClick={() => setActiveFilter("free")}
              variant="accent"
            />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">For You</h2>
            <button className="text-sm text-primary" data-testid="link-view-all-for-you">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockEvents.slice(0, 2).map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Popular Events</h2>
            <button className="text-sm text-primary" data-testid="link-view-all-popular">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockEvents.slice(2).map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
