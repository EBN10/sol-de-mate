import { type LucideIcon, Sparkles } from "lucide-react";

import { cn } from "~/lib/utils";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h1>
        <p className="max-w-2xl text-[15px] text-slate-500">{description}</p>
      </div>
      {action ? <div className="flex items-center gap-3">{action}</div> : null}
    </div>
  );
}

export function AdminSurface({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function AdminMetricCard({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
  accent: "blue" | "green" | "amber" | "violet";
}) {
  const palette = {
    blue: {
      chip: "bg-blue-50 text-blue-600",
      hint: "text-emerald-600",
    },
    green: {
      chip: "bg-emerald-50 text-emerald-600",
      hint: "text-emerald-600",
    },
    amber: {
      chip: "bg-amber-50 text-amber-600",
      hint: "text-amber-600",
    },
    violet: {
      chip: "bg-violet-50 text-violet-600",
      hint: "text-slate-500",
    },
  }[accent];

  return (
    <AdminSurface className="p-5">
      <div className="flex items-center gap-5">
        <div
          className={cn(
            "flex size-16 items-center justify-center rounded-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]",
            palette.chip,
          )}
        >
          <Icon className="size-7" strokeWidth={1.9} />
        </div>
        <div className="space-y-1">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="text-[2rem] leading-none font-semibold tracking-[-0.04em] text-slate-950">
            {value}
          </p>
          <p className={cn("text-sm", palette.hint)}>{hint}</p>
        </div>
      </div>
    </AdminSurface>
  );
}

export function AdminSectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h2>
        {description ? (
          <p className="text-sm text-slate-500">{description}</p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function AdminModulePlaceholder({
  title,
  description,
  eyebrow,
  bullets,
}: {
  title: string;
  description: string;
  eyebrow: string;
  bullets: string[];
}) {
  return (
    <div className="space-y-6">
      <AdminPageHeader title={title} description={description} />
      <AdminSurface className="overflow-hidden p-0">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-amber-700">
              {eyebrow}
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">
                Modulo reservado para la siguiente iteracion.
              </h2>
              <p className="max-w-xl text-[15px] leading-7 text-slate-500">
                La navegacion ya contempla esta superficie dentro del backoffice,
                asi que cuando conectemos la siguiente capa del negocio no hace
                falta rediseñar el panel.
              </p>
            </div>
            <div className="grid gap-3">
              {bullets.map((bullet) => (
                <div
                  key={bullet}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-600"
                >
                  {bullet}
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[320px] items-end overflow-hidden bg-[linear-gradient(180deg,#F7F3EC_0%,#EEF5FF_100%)] p-8">
            <div className="absolute inset-6 rounded-[28px] border border-white/70 bg-white/60" />
            <div className="relative z-10 w-full rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.35)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Backoffice</p>
                <div className="rounded-full bg-slate-950 p-2 text-white">
                  <Sparkles className="size-4" />
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="h-3 w-2/3 rounded-full bg-slate-200" />
                <div className="h-3 w-full rounded-full bg-slate-100" />
                <div className="h-3 w-5/6 rounded-full bg-slate-100" />
                <div className="grid gap-3 pt-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="h-3 w-20 rounded-full bg-slate-200" />
                    <div className="mt-4 h-8 w-24 rounded-2xl bg-blue-100" />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="h-3 w-24 rounded-full bg-slate-200" />
                    <div className="mt-4 h-8 w-16 rounded-2xl bg-amber-100" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminSurface>
    </div>
  );
}
