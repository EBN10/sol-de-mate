import {
  CreditCard,
  ShieldCheck,
  Award,
  MessageSquare,
} from "lucide-react";
import { Separator } from "~/components/ui/separator";

const badges = [
  {
    icon: CreditCard,
    title: "Envíos a todo el país",
    desc: "Recibí tu pedido en la puerta de tu casa.",
  },
  {
    icon: ShieldCheck,
    title: "Pagos 100% seguros",
    desc: "Comprá con tranquilidad con todos los medios de pago.",
  },
  {
    icon: Award,
    title: "Calidad garantizada",
    desc: "Productos seleccionados por su diseño y durabilidad.",
  },
  {
    icon: MessageSquare,
    title: "Atención personalizada",
    desc: "Estamos para ayudarte antes y después de tu compra.",
  },
];

export function TrustBadges() {
  return (
    <>
      <Separator />
      <section className="bg-secondary py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
            {badges.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <div key={i} className="flex items-start gap-4">
                  <div className="shrink-0 text-primary">
                    <Icon className="size-[30px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-bold text-foreground">
                      {badge.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {badge.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
