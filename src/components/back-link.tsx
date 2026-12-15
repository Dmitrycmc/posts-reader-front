import { ChevronLeftIcon } from "lucide-react";
import { cn } from "cn";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

// Icon-only, so the label names the link for screen readers and the tooltip.
export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "hidden sm:inline-flex",
      )}
    >
      <ChevronLeftIcon aria-hidden="true" />
    </Link>
  );
}
