import { useState } from "react";
import { Input } from "@/components/ui/input";
import { EventCard } from "@/components/EventCard";
import { ChatbotButton } from "@/components/ChatbotButton";
import { Search, Mic, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  //todo: remove mock functionality
  const mockEvents = [
    {
      id: "1",
      title: "Jazz Night - Accessible Seating",
      venue: "Blue Note Club",
      date: "Oct 20, 2025",
      time: "8:00 PM",
      price: "$35",
      imageGradient: "bg-gradient-to-br from-indigo-400 to-purple-500",
      accessibilityFeatures: ["wheelchair" as const, "audio" as const],
    },
    {
      id: "2",
      title: "Cooking Class - Adaptive Kitchen",
      venue: "Culinary Arts School",
      date: "Oct 22, 2025",
      time: "3:00 PM",
      price: "$45",
      imageGradient: "bg-gradient-to-br from-green-400 to-emerald-500",
      accessibilityFeatures: ["wheelchair" as const, "visual" as const, "signLanguage" as const],
    },
  ];

  return (
    <div className="pb-20">
      <div className="bg-card border-b border-card-border sticky top-0 z-10 p-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 h-14 text-base"
              data-testid="input-search-events"
            />
            <button
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              data-testid="button-voice-search"
            >
              <Mic className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <Button
            size="icon"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="h-14 w-14"
            data-testid="button-toggle-filters"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {showFilters && (
        <Card className="m-4 p-4 space-y-4">
          <div className="space-y-3">
            <h3 className="font-semibold">Event Type</h3>
            <div className="space-y-2">
              {["Music", "Arts", "Sports", "Social", "Educational"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <Checkbox id={type} data-testid={`checkbox-filter-${type.toLowerCase()}`} />
                  <Label htmlFor={type} className="cursor-pointer">{type}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Price Range</h3>
            <div className="space-y-2">
              {["Free", "Under $20", "$20-$50", "Over $50"].map((price) => (
                <div key={price} className="flex items-center gap-2">
                  <Checkbox id={price} data-testid={`checkbox-filter-${price.toLowerCase().replace(/\s+/g, '-')}`} />
                  <Label htmlFor={price} className="cursor-pointer">{price}</Label>
                </div>
              ))}
            </div>
          </div>

          <Button className="w-full" data-testid="button-apply-filters">
            Apply Filters
          </Button>
        </Card>
      )}

      <div className="p-4 space-y-4">
        {mockEvents.map((event) => (
          <EventCard key={event.id} {...event} />
        ))}
      </div>

      <ChatbotButton />
    </div>
  );
}
