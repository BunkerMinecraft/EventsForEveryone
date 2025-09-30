import { Card } from "@/components/ui/card";
import { MessageCircle, Users } from "lucide-react";

export default function MessagesPage() {
  //todo: remove mock functionality
  const groupChats = [
    {
      id: "1",
      eventTitle: "Art Workshop - Oct 15",
      participants: 12,
      lastMessage: "Looking forward to meeting everyone!",
      time: "2h ago",
    },
    {
      id: "2",
      eventTitle: "Jazz Night - Oct 20",
      participants: 8,
      lastMessage: "Does anyone need a ride?",
      time: "5h ago",
    },
  ];

  return (
    <div className="pb-20 p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Messages</h1>
        <MessageCircle className="w-6 h-6 text-muted-foreground" />
      </div>

      <div className="space-y-3">
        {groupChats.map((chat) => (
          <Card
            key={chat.id}
            className="p-4 hover-elevate cursor-pointer"
            onClick={() => console.log("Opening chat:", chat.eventTitle)}
            data-testid={`card-chat-${chat.id}`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold">{chat.eventTitle}</h3>
              <span className="text-xs text-muted-foreground">{chat.time}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{chat.lastMessage}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{chat.participants} participants</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
