"use client";

import { useState } from "react";
import { Logo, type LogoColor, type LogoVariant } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

interface ReplayLogoProps {
  variant: LogoVariant;
  color: LogoColor;
  height?: number;
}

/**
 * Shows an animated logo with a "Replay" control. Changing the key remounts the image,
 * which restarts the CSS reveal animation.
 */
export function ReplayLogo({ variant, color, height = 96 }: ReplayLogoProps) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="flex flex-col items-start gap-6">
      <div key={replayKey} className="flex min-h-[140px] items-center">
        <Logo variant={variant} color={color} animated height={height} priority />
      </div>
      <Button variant="secondary" onClick={() => setReplayKey((k) => k + 1)}>
        Replay logo animation
      </Button>
    </div>
  );
}
