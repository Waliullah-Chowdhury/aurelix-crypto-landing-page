import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Reveal } from "./shared";

export default function CTA() {
  const [sent, setSent] = useState(false);

  return (
    <section id="cta" className="relative px-6 pb-24 lg:px-10">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-lime px-8 py-16 text-black sm:px-16 sm:py-24">
          <div className="animate-spin-slow pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border border-black/10" />
          <div className="animate-spin-slow pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-dashed border-black/15" style={{ animationDirection: "reverse" }} />
          <div className="pointer-events-none absolute -bottom-20 -left-10 select-none font-display text-[14rem] font-bold leading-none text-black/[0.05]">
            $
          </div>

          <div className="relative grid items-end gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-black/60">Private access</div>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
                Build your wealth
                <br />
                on solid ground.
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="relative"
            >
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl bg-black px-6 py-5 text-sm text-lime">
                  ✓ You're on the list. A concierge will be in touch shortly.
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center rounded-2xl bg-black/90 p-2 pl-5">
                    <input
                      required
                      type="email"
                      placeholder="Your email address"
                      className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                    />
                    <button className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime text-black transition-transform hover:scale-105" aria-label="Join">
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-black/60">No fees for the first 90 days. Cancel anytime.</p>
                </>
              )}
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
