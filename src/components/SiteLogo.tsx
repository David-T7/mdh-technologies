"use client";

import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

/**
 * No header bar: the one-line logo sits top left and scrolls away with the
 * page. White and lime on Home's blue; blue on the light places.
 */
export function SiteLogo() {
  // Light on the places that open on blue
  const onBlue = ["/", "/learning-hub"].includes(usePathname());
  return (
    <div className="wrap absolute inset-x-0 top-0 z-20 pt-4 md:pt-6">
      <Logo tone={onBlue ? "light" : "blue"} className="h-7 w-auto md:h-8" />
    </div>
  );
}
