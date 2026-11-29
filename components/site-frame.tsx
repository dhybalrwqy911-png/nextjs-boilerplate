"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { sectionTheme } from "@/lib/section-theme";

type SiteFrameProps = {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
};

export function SiteFrame({ children, header, footer }: SiteFrameProps) {
  const pathname = usePathname();
  const hideWatermark = pathname === "/" || pathname === "/store";

  return (
    <div className={`site-frame flex min-h-svh flex-col ${hideWatermark ? "before:hidden" : ""}`} data-section-theme={sectionTheme(pathname)}>
      {header}
      <main id="main" className="min-w-0 break-words xl:flex-1">{children}</main>
      {pathname !== "/store" && footer}
    </div>
  );
}
