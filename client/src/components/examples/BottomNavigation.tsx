import { BottomNavigation } from "../BottomNavigation";
import { useState } from "react";

export default function BottomNavigationExample() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="relative h-20 bg-background">
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
