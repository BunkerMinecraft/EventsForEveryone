import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Switch } from "@/components/ui/switch";
import { CheckCircle2 } from "lucide-react";

interface BookingFlowProps {
  eventTitle: string;
  onComplete: () => void;
}

export function BookingFlow({ eventTitle, onComplete }: BookingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [joinGroupChat, setJoinGroupChat] = useState(true);

  const timeSlots = ["10:00 AM", "2:00 PM", "4:00 PM", "7:00 PM"];

  if (step === 1) {
    return (
      <Card className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold">Select Date & Time</h2>
        
        <div className="space-y-4">
          <div>
            <Label className="text-base mb-2 block">Choose a date</Label>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              data-testid="calendar-date-picker"
            />
          </div>

          <div>
            <Label className="text-base mb-2 block">Choose a time</Label>
            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  onClick={() => setSelectedTime(time)}
                  className="min-h-12"
                  data-testid={`button-time-${time.replace(/\s+/g, '-')}`}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Button
          onClick={() => setStep(2)}
          disabled={!selectedDate || !selectedTime}
          className="w-full min-h-12"
          data-testid="button-continue-booking"
        >
          Continue to Payment
        </Button>
      </Card>
    );
  }

  if (step === 2) {
    return (
      <Card className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold">Payment Information</h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              data-testid="input-card-number"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input id="expiry" placeholder="MM/YY" data-testid="input-card-expiry" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input id="cvv" placeholder="123" data-testid="input-card-cvv" />
            </div>
          </div>

          <div className="bg-muted p-4 rounded-md">
            <div className="flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-lg">$25.00</span>
            </div>
          </div>
        </div>

        <Button
          onClick={() => setStep(3)}
          className="w-full min-h-12 bg-accent text-accent-foreground"
          data-testid="button-complete-payment"
        >
          Complete Payment
        </Button>
      </Card>
    );
  }

  if (step === 3) {
    return (
      <Card className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold">Join Group Chat?</h2>
        
        <Card className="p-4 bg-muted">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Connect with other attendees</p>
              <p className="text-sm text-muted-foreground">12 people attending at this time</p>
            </div>
            <Switch
              checked={joinGroupChat}
              onCheckedChange={setJoinGroupChat}
              data-testid="switch-join-chat"
            />
          </div>
        </Card>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setStep(4)}
            className="flex-1 min-h-12"
            data-testid="button-skip-chat"
          >
            Skip
          </Button>
          <Button
            onClick={() => setStep(4)}
            className="flex-1 min-h-12"
            data-testid="button-confirm-chat"
          >
            {joinGroupChat ? "Join & Continue" : "Continue"}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 text-center space-y-6">
      <div className="flex justify-center">
        <CheckCircle2 className="w-20 h-20 text-green-500" />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">Congratulations!</h2>
        <p className="text-muted-foreground">Your booking is confirmed</p>
      </div>

      <Card className="p-4 text-left bg-muted">
        <h3 className="font-semibold mb-2">{eventTitle}</h3>
        <p className="text-sm text-muted-foreground">
          {selectedDate?.toLocaleDateString()} at {selectedTime}
        </p>
      </Card>

      <p className="text-sm text-muted-foreground">
        Tickets have been sent to your email
      </p>

      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onComplete}
          className="flex-1 min-h-12"
          data-testid="button-add-calendar"
        >
          Add to Calendar
        </Button>
        <Button
          onClick={onComplete}
          className="flex-1 min-h-12"
          data-testid="button-view-ticket"
        >
          View Ticket
        </Button>
      </div>
    </Card>
  );
}
