import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { Send, Sparkles, Loader2 } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  filters?: {
    accessibility?: string[];
    eventType?: string[];
    priceRange?: string;
    date?: string;
  };
}

export default function AISearchPreview() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI event assistant. Tell me what kind of accessible event you're looking for, and I'll help you find the perfect match!",
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  //todo: remove mock functionality - replace with real AI integration
  const mockAIResponse = (userMessage: string): ChatMessage => {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes("wheelchair") && lowerMsg.includes("music")) {
      return {
        role: "assistant",
        content: "I found wheelchair-accessible music events for you! Here are some great options:",
        filters: {
          accessibility: ["wheelchair"],
          eventType: ["music"],
        },
      };
    }
    
    if (lowerMsg.includes("free") && lowerMsg.includes("weekend")) {
      return {
        role: "assistant",
        content: "Here are free events happening this weekend:",
        filters: {
          priceRange: "free",
          date: "weekend",
        },
      };
    }
    
    if (lowerMsg.includes("sensory") || lowerMsg.includes("quiet")) {
      return {
        role: "assistant",
        content: "I've filtered for sensory-friendly events that provide a calm, accommodating environment:",
        filters: {
          accessibility: ["sensory"],
        },
      };
    }

    return {
      role: "assistant",
      content: "I understand you're looking for events. Could you tell me more about your accessibility needs or preferences? For example: 'Find wheelchair accessible concerts' or 'Show me free events this weekend'",
    };
  };

  const mockFilteredEvents = [
    {
      id: "1",
      title: "Acoustic Evening - Accessible Venue",
      venue: "Harmony Hall",
      date: "Oct 25, 2025",
      time: "7:00 PM",
      price: "$20",
      imageGradient: "bg-gradient-to-br from-violet-400 to-purple-500",
      accessibilityFeatures: ["wheelchair" as const, "audio" as const, "signLanguage" as const],
    },
    {
      id: "2",
      title: "Jazz & Chill - All Welcome",
      venue: "Blue Note Lounge",
      date: "Oct 27, 2025",
      time: "8:30 PM",
      price: "Free",
      imageGradient: "bg-gradient-to-br from-blue-400 to-indigo-500",
      accessibilityFeatures: ["wheelchair" as const, "sensory" as const],
    },
  ];

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage: ChatMessage = { role: "user", content: message };
    setChatHistory([...chatHistory, userMessage]);
    setMessage("");
    setIsProcessing(true);

    setTimeout(() => {
      const aiResponse = mockAIResponse(message);
      setChatHistory((prev) => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 1000);
  };

  const lastAssistantMessage = chatHistory
    .slice()
    .reverse()
    .find((msg) => msg.role === "assistant");

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="sticky top-0 z-10 bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          <h1 className="text-xl font-bold">AI Event Search</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <Card className="p-4 space-y-4 max-h-96 overflow-y-auto">
          {chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
                data-testid={`message-${msg.role}-${idx}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-xs font-semibold text-accent">AI Assistant</span>
                  </div>
                )}
                <p className="text-sm">{msg.content}</p>
                
                {msg.filters && (
                  <div className="mt-2 pt-2 border-t border-border/50">
                    <p className="text-xs opacity-75">Applied filters:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {msg.filters.accessibility?.map((f) => (
                        <span key={f} className="text-xs bg-accent/20 px-2 py-0.5 rounded">
                          {f}
                        </span>
                      ))}
                      {msg.filters.eventType?.map((f) => (
                        <span key={f} className="text-xs bg-accent/20 px-2 py-0.5 rounded">
                          {f}
                        </span>
                      ))}
                      {msg.filters.priceRange && (
                        <span className="text-xs bg-accent/20 px-2 py-0.5 rounded">
                          {msg.filters.priceRange}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-accent" />
                <span className="text-sm text-muted-foreground">Searching...</span>
              </div>
            </div>
          )}
        </Card>

        <div className="flex gap-2 sticky bottom-4 bg-background pt-2">
          <Input
            placeholder="e.g., 'Find wheelchair accessible concerts near me'"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 h-12"
            data-testid="input-ai-search"
          />
          <Button
            onClick={handleSend}
            disabled={!message.trim() || isProcessing}
            className="h-12 w-12 bg-accent text-accent-foreground"
            data-testid="button-ai-send"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>

        {lastAssistantMessage?.filters && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Filtered Results</h2>
            {mockFilteredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        )}

        <Card className="p-4 bg-muted/50 border-dashed">
          <h3 className="font-semibold mb-2 text-sm">Try asking:</h3>
          <div className="space-y-2">
            {[
              "Find wheelchair accessible music events",
              "Show me free events this weekend",
              "What sensory-friendly activities are nearby?",
              "I need sign language support at art workshops",
            ].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setMessage(suggestion)}
                className="block w-full text-left text-sm text-primary hover:underline"
                data-testid={`suggestion-${suggestion.slice(0, 20)}`}
              >
                "{suggestion}"
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
