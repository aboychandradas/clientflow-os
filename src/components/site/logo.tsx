import Link from "next/link";
import { Workflow } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  className,
  onClick,
}: {
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 font-heading text-base font-semibold tracking-tight",
        className,
      )}
    >
      <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Workflow className="size-4" />
      </span>
      ClientFlow OS
    </Link>
  );
}
