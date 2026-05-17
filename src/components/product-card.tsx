import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { cn } from "~/lib/utils";

export interface ProductCardProps {
  name: string;
  price: string;
  currency: string;
  image: string;
  stockLabel: string;
  stockType: "normal" | "low";
  href: string;
  className?: string;
}

export function ProductCard({
  name,
  price,
  currency,
  image,
  stockLabel,
  stockType,
  href,
  className,
}: ProductCardProps) {
  return (
    <Link href={href} className={cn("group", className)}>
      <Card className="h-full border-0 p-3.5 ring-1 ring-border transition-all group-hover:-translate-y-0.5 group-hover:ring-primary/30 group-hover:shadow-lg">
        {/* Image */}
        <CardContent className="p-0">
          <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-secondary">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            />
          </div>

          {/* Info */}
          <h3 className="mb-1 truncate text-sm font-semibold text-foreground">
            {name}
          </h3>
          <div className="mb-2 flex items-baseline gap-1">
            <span className="text-base font-bold text-foreground">{price}</span>
            <span className="text-xs text-muted-foreground">{currency}</span>
          </div>
          <Badge
            variant="secondary"
            className={cn(
              "rounded-full border-0 text-xs font-medium",
              stockType === "low"
                ? "bg-sdm-orange-light text-sdm-orange"
                : "bg-sdm-blue-light text-primary"
            )}
          >
            {stockLabel}
          </Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
