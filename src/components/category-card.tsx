import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "~/components/ui/card";
import { ArrowRight } from "lucide-react";
import { cn } from "~/lib/utils";

export interface CategoryCardProps {
  name: string;
  icon: string;
  accent?: boolean;
  href: string;
  className?: string;
}

export function CategoryCard({
  name,
  icon,
  accent = false,
  href,
  className,
}: CategoryCardProps) {
  return (
    <Link href={href} className={cn("group", className)}>
      <Card
        className={cn(
          "flex h-full flex-col items-center border-2 bg-card p-6 ring-0 transition-all group-hover:-translate-y-0.5 group-hover:shadow-md lg:p-8",
          accent
            ? "border-sdm-orange/20 group-hover:border-sdm-orange/50"
            : "border-primary/20 group-hover:border-primary/50"
        )}
      >
        <CardContent className="flex flex-col items-center p-0">
          <div className="relative mb-4 h-16 w-16 lg:h-20 lg:w-20">
            <Image
              src={icon}
              alt={name}
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>
          <h3 className="mb-1.5 text-sm font-bold text-foreground lg:text-base">
            {name}
          </h3>
          <span
            className={cn(
              "flex items-center gap-1 text-xs font-medium group-hover:underline",
              accent ? "text-sdm-orange" : "text-primary"
            )}
          >
            Ver más
            <ArrowRight className="size-3" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
