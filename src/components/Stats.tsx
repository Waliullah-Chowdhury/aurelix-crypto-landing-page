import { motion } from "framer-motion";
import { CountUp, Eyebrow, Reveal } from "./shared";

const stats = [
  { v: 48.2, d: 1, p: "$", s: "B+", l: "Assets under custody" },
  { v: 168, d: 0, p: "", s: "K+", l: "Active investors" },
  { v: 99.99, d: 2, p: "", s: "%", l: "Platform uptime" },
  { v: 140, d: 0, p: "", s: "+", l: "Countries supported" },
];

export default function Stats() {
  return (
    <section id="stats" className="relative px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>By the numbers</Eyebrow>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.9 }}
              className={`group relative overflow-hidden py-10 pl-0 sm:pl-6 ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-6 lg:pl-6" : ""}`}
            >
              <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-700 group-hover:scale-x-100" />
              <div className="font-display text-3xl font-medium text-white transition-colors group-hover:text-lime sm:text-5xl">
                <CountUp to={s.v} decimals={s.d} prefix={s.p} suffix={s.s} />
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.2em] text-white/40">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
