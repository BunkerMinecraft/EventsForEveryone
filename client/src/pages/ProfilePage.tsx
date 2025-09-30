import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Settings, Heart, Ticket, LogOut } from "lucide-react";
import { AccessibilityBadge } from "@/components/AccessibilityBadge";

export default function ProfilePage() {
  //todo: remove mock functionality
  const userPreferences = {
    accessibility: ["wheelchair" as const, "audio" as const],
    interests: ["Arts", "Music", "Social"],
  };

  return (
    <div className="pb-20 p-4 space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
              JD
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">John Doe</h2>
            <p className="text-sm text-muted-foreground">john.doe@email.com</p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold mb-2">Accessibility Needs</h3>
            <div className="flex flex-wrap gap-2">
              {userPreferences.accessibility.map((type) => (
                <AccessibilityBadge key={type} type={type} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-2">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {userPreferences.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 bg-muted rounded-md text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-2">
        <Button
          variant="outline"
          className="w-full justify-start gap-3 h-12"
          onClick={() => console.log("My Tickets")}
          data-testid="button-my-tickets"
        >
          <Ticket className="w-5 h-5" />
          <span>My Tickets</span>
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start gap-3 h-12"
          onClick={() => console.log("Saved Events")}
          data-testid="button-saved-events"
        >
          <Heart className="w-5 h-5" />
          <span>Saved Events</span>
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start gap-3 h-12"
          onClick={() => console.log("Settings")}
          data-testid="button-settings"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start gap-3 h-12 text-destructive border-destructive"
          onClick={() => console.log("Sign Out")}
          data-testid="button-sign-out"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </Button>
      </div>
    </div>
  );
}
