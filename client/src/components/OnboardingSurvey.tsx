import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Accessibility, Volume2, Eye, Leaf, Hand, Music, Heart, Users, Palette, Book } from "lucide-react";

interface SurveyStep {
  question: string;
  options: { id: string; label: string; icon?: typeof Accessibility }[];
}

const surveySteps: SurveyStep[] = [
  {
    question: "What accessibility features do you need?",
    options: [
      { id: "wheelchair", label: "Accessibility Accessible", icon: Accessibility },
      { id: "audio", label: "Audio Assistance", icon: Volume2 },
      { id: "visual", label: "Visual Assistance", icon: Eye },
      { id: "sensory", label: "Sensory-Friendly", icon: Leaf },
      { id: "signLanguage", label: "Sign Language Support", icon: Hand },
    ],
  },
  {
    question: "What types of events interest you?",
    options: [
      { id: "music", label: "Music & Concerts", icon: Music },
      { id: "sports", label: "Sports & Fitness", icon: Heart },
      { id: "social", label: "Social Gatherings", icon: Users },
      { id: "arts", label: "Arts & Crafts", icon: Palette },
      { id: "educational", label: "Workshops & Learning", icon: Book },
    ],
  },
];

interface OnboardingSurveyProps {
  onComplete: (preferences: Record<string, string[]>) => void;
}

export function OnboardingSurvey({ onComplete }: OnboardingSurveyProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string[]>>({});

  const currentStepData = surveySteps[currentStep];
  const progress = ((currentStep + 1) / surveySteps.length) * 100;

  const handleToggle = (optionId: string) => {
    const current = selections[currentStep] || [];
    const updated = current.includes(optionId)
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];
    setSelections({ ...selections, [currentStep]: updated });
  };

  const handleContinue = () => {
    if (currentStep < surveySteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const preferences = {
        accessibility: selections[0] || [],
        interests: selections[1] || [],
      };
      console.log("Survey completed:", preferences);
      onComplete(preferences);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {currentStep + 1} of {surveySteps.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <h2 className="text-2xl font-semibold">{currentStepData.question}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentStepData.options.map((option) => {
              const Icon = option.icon;
              const isSelected = (selections[currentStep] || []).includes(option.id);

              return (
                <div
                  key={option.id}
                  className={`flex items-center gap-3 p-4 rounded-md border-2 cursor-pointer hover-elevate ${
                    isSelected ? "border-primary bg-primary/5" : "border-card-border"
                  }`}
                  onClick={() => handleToggle(option.id)}
                  data-testid={`checkbox-${option.id}`}
                >
                  <Checkbox
                    id={option.id}
                    checked={isSelected}
                    onCheckedChange={() => handleToggle(option.id)}
                  />
                  {Icon && <Icon className="w-6 h-6 text-primary" />}
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer text-base">
                    {option.label}
                  </Label>
                </div>
              );
            })}
          </div>

          <Button
            onClick={handleContinue}
            className="w-full min-h-14 text-base bg-primary text-primary-foreground"
            disabled={(selections[currentStep] || []).length === 0}
            data-testid="button-continue"
          >
            {currentStep < surveySteps.length - 1 ? "Continue" : "Complete"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
