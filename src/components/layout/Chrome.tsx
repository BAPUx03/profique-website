"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Everything around a page of the website. The admin panel stands on its own. */
export function Chrome({ site, children }: { site: ReactNode; children: ReactNode }) {
  return usePathname().split("/")[1] === "admin" ? children : site;
}
