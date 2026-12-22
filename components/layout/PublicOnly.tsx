"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PublicOnly({ children }: { children: ReactNode }) {
  return usePathname() === "/staff/design" ? null : children;
}
