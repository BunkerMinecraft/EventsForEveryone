import { AccessibilityBadge } from "../AccessibilityBadge";

export default function AccessibilityBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <AccessibilityBadge type="wheelchair" />
      <AccessibilityBadge type="audio" />
      <AccessibilityBadge type="visual" />
      <AccessibilityBadge type="sensory" />
      <AccessibilityBadge type="signLanguage" />
    </div>
  );
}
