import { EventCard } from "../EventCard";

export default function EventCardExample() {
  return (
    <div className="max-w-sm">
      <EventCard
        id="1"
        title="Art Workshop for All Abilities"
        venue="Community Arts Center"
        date="Oct 15, 2025"
        time="2:00 PM - 4:00 PM"
        price="$25"
        imageGradient="bg-gradient-to-br from-purple-400 to-pink-500"
        accessibilityFeatures={["wheelchair", "audio", "visual", "sensory"]}
        onBook={() => console.log("Booking art workshop")}
      />
    </div>
  );
}
