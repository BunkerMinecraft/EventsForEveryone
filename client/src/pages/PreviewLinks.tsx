import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Calendar, MessageCircle, ArrowRight } from "lucide-react";

export default function PreviewLinks() {
  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold mb-6">Feature Previews</h1>
        
        <Link href="/preview/booking">
          <Card className="p-6 hover-elevate cursor-pointer" data-testid="link-booking-preview">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="font-semibold">Booking Flow</h3>
                  <p className="text-sm text-muted-foreground">Full event booking experience</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>

        <Link href="/preview/ai-search">
          <Card className="p-6 hover-elevate cursor-pointer" data-testid="link-ai-search-preview">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-8 h-8 text-accent" />
                <div>
                  <h3 className="font-semibold">AI Search & Filter</h3>
                  <p className="text-sm text-muted-foreground">Chatbot-powered event discovery</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </Link>

        <Link href="/">
          <Card className="p-4 hover-elevate cursor-pointer text-center" data-testid="link-main-app">
            <p className="text-sm text-primary">← Back to Main App</p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
