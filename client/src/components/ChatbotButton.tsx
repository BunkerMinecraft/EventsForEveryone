import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      console.log("Chatbot message:", message);
      setMessage("");
    }
  };

  return (
    <>
      {isOpen && (
        <Card className="fixed bottom-24 right-4 w-80 max-w-[calc(100vw-2rem)] z-50 p-4 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">AI Event Assistant</h3>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsOpen(false)}
              data-testid="button-close-chatbot"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-3">
            <div className="bg-muted rounded-lg p-3 text-sm">
              <p className="text-muted-foreground">
                Hi! I can help you find accessible events. Try asking me:
              </p>
              <ul className="mt-2 space-y-1 text-xs">
                <li>• "Find wheelchair accessible concerts"</li>
                <li>• "Show me free events this weekend"</li>
                <li>• "What's sensory-friendly near me?"</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Ask me anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                data-testid="input-chatbot-message"
              />
              <Button onClick={handleSend} data-testid="button-send-message">
                Send
              </Button>
            </div>
          </div>
        </Card>
      )}

      <Button
        size="icon"
        onClick={() => {
          console.log("Chatbot toggled");
          setIsOpen(!isOpen);
        }}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg z-40"
        data-testid="button-chatbot"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </>
  );
}
