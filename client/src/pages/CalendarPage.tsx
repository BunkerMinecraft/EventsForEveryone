import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Clock, MapPin } from "lucide-react";

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  //todo: remove mock functionality
  const upcomingEvents = [
    {
      id: "1",
      title: "Adaptive Yoga & Meditation",
      venue: "Wellness Center Downtown",
      date: "Oct 12, 2025",
      time: "10:00 AM",
    },
    {
      id: "2",
      title: "Art Workshop for All Abilities",
      venue: "Community Arts Center",
      date: "Oct 15, 2025",
      time: "2:00 PM",
    },
  ];

  return (
    <div className="pb-20 p-4 space-y-6">
      <h1 className="text-2xl font-bold">My Calendar</h1>

      <Card className="p-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md"
          data-testid="calendar-my-events"
        />
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Upcoming Events</h2>
        {upcomingEvents.map((event) => (
          <Card key={event.id} className="p-4" data-testid={`card-upcoming-${event.id}`}>
            <h3 className="font-semibold mb-2">{event.title}</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{event.date} at {event.time}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
