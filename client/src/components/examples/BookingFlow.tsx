import { BookingFlow } from "../BookingFlow";

export default function BookingFlowExample() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <BookingFlow
          eventTitle="Art Workshop for All Abilities"
          onComplete={() => console.log("Booking complete")}
        />
      </div>
    </div>
  );
}
