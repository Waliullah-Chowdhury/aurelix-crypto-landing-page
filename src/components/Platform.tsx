import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Reveal, WordReveal, ease } from "./shared";

const curve =
  "M0 235 C 60 215, 85 120, 140 150 S 215 235, 260 190 S 340 85, 400 110 S 510 55, 600 25";

const coins = [
  { x: 140, y: 150, s: "₿", d: 0.6 },
  { x: 260, y: 190, s: "Ł", d: 1.1 },
  { x: 400, y: 110, s: "Ξ", d: 1.6 },
];

function useLive(start: number, vol: number, ms = 1800) {
  const [v, setV] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setV((p) => p + (Math.random() - 0.48) * vol), ms);
    return () => clearInterval(id);
  }, [vol, ms]);
  return v;
}

export default function Platform() {
  const usd = useLive(4528, 18);
  const btc = useLive(144528, 90, 2200);
  const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <section id="platform" className="relative overflow-hidden py-28 lg:py-36">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="animate-aurora pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-lime/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2 lg:px-10">
        {/* Chart visual */}
        <div className="relative mx-auto aspect-[6/5] w-full max-w-[600px]">
          {/* top-left card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="glass absolute left-0 top-0 z-20 w-56 rounded-2xl p-4"
          >
            <div className="flex items-center gap-2 border-l-2 border-lime pl-3 font-display text-lg font-medium tabular-nums text-lime">
              ${fmt(usd)} <span className="text-[10px] text-white/50">USD</span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-white/45">
              Aurelix unites and secures a growing ecosystem of specialized blockchains.
            </p>
          </motion.div>

          {/* curve */}
          <div className="absolute inset-x-0 top-[22%] aspect-[2/1]">
            <svg viewBox="0 0 600 300" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="curveGlow" x1="0" x2="1">
                  <stop offset="0" stopColor="#b8ff00" stopOpacity="0.2" />
                  <stop offset="1" stopColor="#b8ff00" />
                </linearGradient>
                <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#b8ff00" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#b8ff00" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d={`${curve} L600 300 L0 300 Z`}
                fill="url(#areaFill)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.4, duration: 1.5 }}
              />
              <motion.path
                d={curve}
                fill="none"
                stroke="url(#curveGlow)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
              />
              <circle r="5" fill="#fff">
                <animateMotion dur="7s" repeatCount="indefinite" path={curve} />
              </circle>
            </svg>

            {coins.map((c) => (
              <motion.div
                key={c.s}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: c.d + 0.4, type: "spring", stiffness: 300, damping: 14 }}
                style={{ left: `${(c.x / 600) * 100}%`, top: `${(c.y / 300) * 100}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="pulse-ring absolute inset-0 rounded-full bg-lime/60" />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3 + c.d, ease: "easeInOut" }}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-lime text-base font-bold text-black shadow-[0_0_30px_rgba(184,255,0,0.6)]"
                >
                  {c.s}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* bottom-right card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="glass absolute bottom-0 right-0 z-20 w-60 rounded-2xl p-4"
          >
            <div className="border-l-2 border-lime pl-3 font-display text-base font-medium tabular-nums text-lime">
              {fmt(btc, 0).replace(/,(\d{3})$/, ",$1")} <span className="text-[10px] text-white/50">BTC</span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-white/45">
              Aurelix unites and secures a growing ecosystem of specialized blocks.
            </p>
          </motion.div>

          {/* bottom-left rate card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="glass absolute bottom-[-6%] left-0 z-10 hidden w-52 overflow-hidden rounded-2xl p-4 sm:block"
          >
            <div className="text-[10px] text-white/50">Average Rate</div>
            <div className="mt-1 font-display text-lg font-medium text-white">$4,528 USD</div>
            <div className="mt-1 text-[10px] font-semibold text-lime">↗ +45.66%</div>
            <svg viewBox="0 0 160 40" className="mt-2 h-10 w-full">
              <motion.path
                d="M0 34 C 20 30, 30 36, 50 24 S 80 28, 100 18 S 130 22, 160 6"
                fill="none"
                stroke="#b8ff00"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.8 }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Copy */}
        <div>
          <WordReveal
            className="font-display text-3xl font-semibold leading-[1.2] sm:text-5xl"
            words={[
              { t: "Trusted", c: "text-white/40" },
              { t: "platform", c: "text-lime" },
              { t: "anytime", c: "text-white" },
              { t: "&", c: "text-white/40" },
              { t: "anywhere.", c: "text-metal" },
            ]}
          />
          <Reveal delay={0.2}>
            <div className="mt-6 flex gap-3 text-white/80">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -90 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                  className="text-sm text-lime"
                >
                  ★
                </motion.span>
              ))}
              <span className="ml-2 text-xs text-white/40">4.9 · 32,000 reviews</span>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/50">
              Trade, stake and store across <b className="font-medium text-white">growing ecosystems</b> of specialized
              blockchains. Apps and services on Aurelix connect to every major network — so your capital is always
              working, wherever you are.
            </p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/50">
              Aurelix <b className="font-medium text-white">unites and secures a growing ecosystem</b> with
              institutional-grade custody, instant settlement and a concierge team that never sleeps.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a href="#cta" className="btn-lime group inline-flex items-center gap-3 rounded-xl px-8 py-4 text-sm font-bold">
                Learn More
                <ArrowRight className="transition-transform group-hover:translate-x-1.5" />
              </a>
              <a href="#cta" className="text-sm text-white/50 underline-offset-4 transition-colors hover:text-lime hover:underline">
                Ask question ?
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
