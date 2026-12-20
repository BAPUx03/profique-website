import type { ReactNode } from "react";
import qrcode from "qrcode-generator";
import { CardStage } from "@/components/sections/contact/CardStage";
import { vcard } from "@/lib/vcard";

/** The contact as a QR code: one path of unit squares. The code holds the contact itself, so it needs no connection. */
function contactCode() {
  const code = qrcode(0, "L");
  code.addData(vcard().join("\r\n"));
  code.make();
  const size = code.getModuleCount();
  let path = "";
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      if (code.isDark(row, column)) path += `M${column} ${row}h1v1h-1z`;
    }
  }
  return { size, path };
}

/** The studio's visiting card. It leans towards the pointer and turns over to a code that saves the contact. With children it is large, with the text beside it. */
export function VisitingCard({ children }: { children?: ReactNode }) {
  return <CardStage code={contactCode()}>{children}</CardStage>;
}
