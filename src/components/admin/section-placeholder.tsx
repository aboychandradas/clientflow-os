import type { ComponentType } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SectionPlaceholder({
  title,
  description,
  icon: Icon,
  actionLabel,
  showAction = true,
}: {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  actionLabel?: string;
  showAction?: boolean;
}) {
  const label = actionLabel ?? `New ${title.replace(/s$/, "")}`;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {showAction && (
          <Button disabled className="w-fit">
            <Plus />
            {label}
          </Button>
        )}
      </div>

      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-20 text-center">
        <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <Icon className="size-6" />
        </span>
        <div className="space-y-1">
          <p className="font-medium">Nothing here yet</p>
          <p className="mx-auto max-w-sm text-sm text-muted-foreground">
            This section is part of the app shell. Real data and actions arrive
            in a later phase.
          </p>
        </div>
      </div>
    </div>
  );
}
