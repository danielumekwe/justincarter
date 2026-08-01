const STATS = [
  { value: "850+", label: "COMPLETED PROJECTS" },
  { value: "320+", label: "ENGINEERING STAFF" },
  { value: "45+", label: "GLOBAL CLIENTS" },
  { value: "120+", label: "ACTIVE CONTRACTS" },
];

export default function StatsBar() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 text-center sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <div className="font-heading text-[38px] font-medium text-black">
              {stat.value}
            </div>
            <div className="mt-2 text-xs font-medium tracking-wide text-black/60">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
