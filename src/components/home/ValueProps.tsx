const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 12H19M12 5l7 7-7 7" />
      </svg>
    ),
    title: "Selezione curata",
    desc: "Solo collezioni di qualità selezionate per il retail professionale",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: "Ordine minimo accessibile",
    desc: "Minimi d'ordine pensati per boutique di ogni dimensione",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 3h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
      </svg>
    ),
    title: "Consegne in tutta Italia",
    desc: "Spedizioni tracciate con tempi certi in tutto il territorio nazionale",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Supporto al buyer",
    desc: "Un interlocutore dedicato per ogni account durante tutta la stagione",
  },
];

export default function ValueProps() {
  return (
    <section className="bg-dark px-6 py-5">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-3 px-6 py-4 first:pl-0 last:pr-0">
              <span className="text-accent shrink-0 mt-0.5">{f.icon}</span>
              <div>
                <p className="text-white text-xs font-medium tracking-wide mb-0.5">{f.title}</p>
                <p className="text-white/40 text-xs leading-relaxed hidden md:block">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
