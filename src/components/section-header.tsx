import * as React from "react";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface SectionHeaderProps {
  icon?: React.ReactNode;
  title: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeader({
  icon,
  title,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center justify-between", className)}>
      <h2 className="flex items-center gap-2.5 text-xl font-bold text-foreground lg:text-2xl">
        {icon}
        {title}
      </h2>
      {action && (
        <Button
          variant="link"
          asChild
          className="hidden gap-1 text-sm font-medium text-primary no-underline hover:underline sm:inline-flex"
        >
          <Link href={action.href}>
            {action.label}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      )}
    </div>
  );
}
