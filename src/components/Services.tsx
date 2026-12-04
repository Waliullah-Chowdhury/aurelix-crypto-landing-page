import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Reveal, WordReveal } from "./shared";

const items = [
  {
    n: "01.",
    title: "Service for Any Level of Expertise.",
    body: "From your first purchase to algorithmic portfolios, Aurelix adapts to the way you invest — guided, assisted or fully autonomous.",
  },
  {
    n: "02.",
    title: "Industry best practices.",
    body: "Multi-party computation custody, real-time audits and cold-vault reserves — engineered to the standards of tier-one institutions.",
  },
  {
    n: "03.",
    title: "Protected by insurance.",
    body: "Every digital asset on the platform is covered up to $250M through our Lloyd's-backed custody insurance programme.",
  },
];

export default function Services() {
  const [active, setActive] = useState(1);

  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <WordReveal
          className="font-display text-3xl font-semibold leading-[1.2] sm:text-5xl"
          words={[
            { t: "Your", c: "text-white" },
            { t: "trusted", c: "text-lime" },
            { t: "partner", c: "text-white/40" },
            { t: "of", c: "text-white/40" },
            { t: "cryptocurrency.", c: "text-metal" },
          ]}
        />
        <Reveal delay={0.2}>
          <p className="max-w-sm text-sm leading-relaxed text-white/50 lg:ml-auto">
            Aurelix unites and secures a growing ecosystem of specialized blockchains. Apps and services on the platform
            connect to institutional liquidity, custody and compliance — seamlessly.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-16">
        <div className="flex flex-col gap-3 lg:h-[330px] lg:flex-row lg:gap-0 lg:overflow-hidden lg:rounded-3xl">
          {items.map((it, i) => {
            const on = active === i;
            return (
              <motion.div
                key={it.n}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                animate={{ flexGrow: on ? 1.35 : 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex min-h-[200px] flex-1 basis-0 cursor-pointer flex-col overflow-hidden rounded-3xl p-8 transition-colors duration-500 lg:rounded-none ${
                  on ? "z-10 bg-lime text-black lg:-my-3 lg:rounded-3xl lg:shadow-[0_30px_80px_-20px_rgba(184,255,0,0.45)]" : "glass text-white"
                }`}
                style={on ? { minHeight: 200 } : undefined}
              >
                {!on && <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent" />}
                <div className={`relative font-display text-lg font-semibold ${on ? "text-black" : "text-lime"}`}>{it.n}</div>
                <h3 className="relative mt-6 max-w-[220px] font-display text-[15px] font-semibold leading-snug">{it.title}</h3>

                <motion.div
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20, height: on ? "auto" : 0 }}
                  transition={{ duration: 0.6, delay: on ? 0.15 : 0 }}
                  className="relative overflow-hidden"
                >
                  <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-black/65">{it.body}</p>
                  <a href="#platform" className="group mt-5 inline-flex items-center gap-2 text-sm font-bold">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </a>
                </motion.div>

                <div
                  className={`absolute -bottom-10 -right-10 h-40 w-40 rounded-full border transition-opacity duration-500 ${
                    on ? "border-black/10 opacity-100" : "border-white/5 opacity-0"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
