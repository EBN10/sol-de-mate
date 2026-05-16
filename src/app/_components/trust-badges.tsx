export function TrustBadges() {
  const badges = [
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="6" width="22" height="12" rx="2" />
          <path d="M1 10h22" />
          <path d="M6 15h4" />
        </svg>
      ),
      title: "Envíos a todo el país",
      desc: "Recibí tu pedido en la puerta de tu casa.",
    },
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
      title: "Pagos 100% seguros",
      desc: "Comprá con tranquilidad con todos los medios de pago.",
    },
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="5" />
          <path d="M12 13v3" />
          <path d="M9 21h6" />
          <path d="M12 16v5" />
        </svg>
      ),
      title: "Calidad garantizada",
      desc: "Productos seleccionados por su diseño y durabilidad.",
    },
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M8 10h8" />
          <path d="M8 14h4" />
        </svg>
      ),
      title: "Atención personalizada",
      desc: "Estamos para ayudarte antes y después de tu compra.",
    },
  ];

  return (
    <section className="border-t border-sdm-border bg-sdm-bg-light py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="shrink-0 text-primary">
                {badge.icon}
              </div>
              <div>
                <h3 className="mb-1 text-sm font-bold text-sdm-text">
                  {badge.title}
                </h3>
                <p className="text-xs leading-relaxed text-sdm-text-light">
                  {badge.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
