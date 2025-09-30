import { FilterPill } from "../FilterPill";
import { MapPin, Calendar, DollarSign, Accessibility } from "lucide-react";
import { useState } from "react";

export default function FilterPillExample() {
  const [activeFilter, setActiveFilter] = useState("nearby");

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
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
      <FilterPill 
        label="Accessible" 
        icon={Accessibility} 
        active={activeFilter === "accessible"} 
        onClick={() => setActiveFilter("accessible")}
      />
    </div>
  );
}
