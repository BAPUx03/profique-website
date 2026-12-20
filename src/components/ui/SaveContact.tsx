"use client";

import { useState } from "react";
import { Button, type ButtonVariant } from "@/components/ui/Button";

/** Hands over the contact card. Some phones open it at once, others put it with the downloads. */
export function SaveContact({ variant = "primary", onSave }: { variant?: ButtonVariant; onSave?: () => void }) {
  const [saved, setSaved] = useState(false);
  return (
    <Button
      href="/profique.vcf"
      download
      variant={variant}
      arrow="down"
      done={saved}
      onClick={() => {
        setSaved(true);
        onSave?.();
      }}
    >
      {saved ? "Card is ready" : "Save our contact"}
    </Button>
  );
}
