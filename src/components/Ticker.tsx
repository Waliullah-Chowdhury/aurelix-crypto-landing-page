const coins = [
  { s: "BTC", p: "68,214.50", c: "+2.41%", up: true },
  { s: "ETH", p: "3,842.18", c: "+1.87%", up: true },
  { s: "SOL", p: "172.64", c: "+5.32%", up: true },
  { s: "DOT", p: "9.87", c: "−0.84%", up: false },
  { s: "LTC", p: "91.22", c: "+0.62%", up: true },
  { s: "AVAX", p: "38.41", c: "+3.15%", up: true },
  { s: "LINK", p: "18.73", c: "−1.12%", up: false },
  { s: "ADA", p: "0.64", c: "+2.09%", up: true },
];

export default function Ticker() {
  const items = [...coins, ...coins];
  return (
    <div className="marquee-wrap relative border-y border-white/10 bg-black/40 py-5 backdrop-blur">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#070807] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#070807] to-transparent" />
      <div className="animate-marquee flex w-max gap-14 whitespace-nowrap">
        {items.map((c, i) => (
          <div key={i} className="flex items-center gap-3 text-sm">
            <span className="font-display text-xs font-medium tracking-widest text-white">{c.s}</span>
            <span className="tabular-nums text-white/60">${c.p}</span>
            <span className={`text-xs font-semibold ${c.up ? "text-lime" : "text-rose-400"}`}>
              {c.up ? "▲" : "▼"} {c.c}
            </span>
            <span className="ml-8 h-1 w-1 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </div>
  );
}
