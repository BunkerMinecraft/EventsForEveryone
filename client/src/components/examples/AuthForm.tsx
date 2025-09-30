import { AuthForm } from "../AuthForm";
import { useState } from "react";

export default function AuthFormExample() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <AuthForm
        mode={mode}
        onSubmit={(email, password) => console.log("Auth:", { email, password })}
        onToggleMode={() => setMode(mode === "login" ? "signup" : "login")}
      />
    </div>
  );
}
