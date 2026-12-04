import { motion } from "framer-motion";
import Phones from "./Phones";
import { ArrowUpRight, CountUp, Eyebrow, WordReveal, ease } from "./shared";

const avatars = [
  "https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=120&w=120",
  "https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=120&w=120",
  "https://images.pexels.com/photos/13430268/pexels-photo-13430268.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=120&w=120",
  "https://images.pexels.com/photos/37272329/pexels-photo-37272329.png?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=120&w=120",
  "https://images.pexels.com/photos/34128354/pexels-photo-34128354.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=120&w=120",
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* backgrounds */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="animate-aurora pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-lime/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-emerald-400/10 blur-[140px]" />
      <motion.div
        initial={{ opacity: 0, x: 120 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2, ease, delay: 0.6 }}
        className="pointer-events-none absolute -right-10 top-28 hidden select-none font-display text-[18rem] font-bold leading-none text-white/[0.025] lg:block"
      >
        READY
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-6 pb-24 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.3 }}>
            <Eyebrow>Keep your money safe</Eyebrow>
          </motion.div>

          <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl xl:text-[4.4rem]">
            <WordReveal words={[{ t: "Best", c: "text-metal" }, { t: "crypto", c: "text-white/40" }]} delay={0.4} />
            <WordReveal words={[{ t: "investing", c: "text-lime" }, { t: "platform", c: "text-lime" }]} delay={0.6} />
            <WordReveal words={[{ t: "for", c: "text-white/40" }, { t: "your", c: "text-white" }, { t: "future.", c: "text-white" }]} delay={0.85} />
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.2, ease }}
            className="mt-9 h-px max-w-md origin-left bg-gradient-to-r from-white/30 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="mt-7 flex items-center gap-5"
          >
            <div className="flex -space-x-3">
              {avatars.map((a, i) => (
                <motion.img
                  key={a}
                  src={a}
                  alt="Aurelix investor"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + i * 0.1, type: "spring", stiffness: 260, damping: 16 }}
                  whileHover={{ y: -6, zIndex: 10 }}
                  className="h-11 w-11 rounded-full border-2 border-[#070807] object-cover ring-1 ring-lime/50"
                />
              ))}
            </div>
            <div>
              <div className="font-display text-xl font-medium">
                <CountUp to={168} suffix="K+" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/50">
                <span className="animate-blink h-1.5 w-1.5 rounded-full bg-lime" /> Realtime users
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.5 }}
            className="mt-10 flex items-center gap-6"
          >
            <a href="#services" className="group relative h-[68px] w-[104px] shrink-0">
              <span className="absolute left-0 top-0 h-[68px] w-[68px] rounded-full border border-lime/70 transition-transform duration-500 group-hover:-translate-x-1" />
              <span className="absolute left-9 top-0 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-lime text-black transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-45">
                <ArrowUpRight className="h-7 w-7" />
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              Aurelix unites and secures a growing ecosystem of specialized blockchains, vaults and institutional-grade
              services — all in one platform.
            </p>
          </motion.div>
        </div>

        {/* Right */}
        <div className="relative -mx-6 flex h-[420px] justify-center sm:mx-0 sm:h-[620px]">
          <div className="w-[560px] shrink-0 origin-top scale-[0.66] sm:scale-100">
            <Phones />
          </div>
        </div>
      </div>
    </section>
  );
}
