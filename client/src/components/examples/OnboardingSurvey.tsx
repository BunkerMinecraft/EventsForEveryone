import { OnboardingSurvey } from "../OnboardingSurvey";

export default function OnboardingSurveyExample() {
  return (
    <OnboardingSurvey
      onComplete={(preferences) => console.log("Survey completed:", preferences)}
    />
  );
}
