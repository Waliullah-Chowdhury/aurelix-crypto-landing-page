import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ease } from "./shared";

const linePath =
  "M0 90 C 20 80, 30 95, 50 70 S 80 60, 100 62 S 130 30, 150 40 S 180 10, 200 18 S 230 4, 250 8";

function PhoneShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-gradient-to-b from-[#3a3d39] via-[#111311] to-[#2a2d29] p-[3px] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(184,255,0,0.25)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-[#0a0b0a] ring-1 ring-black">
        <div className="absolute left-1/2 top-2.5 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(184,255,0,0.12),transparent_55%)]" />
        {children}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.06] via-transparent to-transparent" />
      </div>
    </div>
  );
}

function PhoneOne() {
  const [price, setPrice] = useState(9.872098);
  useEffect(() => {
    const id = setInterval(() => setPrice((p) => Math.max(9.6, Math.min(10.1, p + (Math.random() - 0.48) * 0.012))), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <PhoneShell className="h-[470px] w-[228px]">
      <div className="relative flex h-full flex-col px-4 pt-10 text-[9px] text-white/60">
        <div className="flex items-center justify-between">
          <span className="text-white/50">‹</span>
          <span className="text-[10px] text-white">Ethereum</span>
          <span className="w-2" />
        </div>
        <div className="mt-4 flex flex-col items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm text-white">Ξ</div>
          <div className="mt-1.5 text-[8px] uppercase tracking-widest text-white/40">Balance</div>
          <div className="font-display text-[19px] font-medium text-white tabular-nums">{price.toFixed(6)} ETH</div>
        </div>

        <div className="relative mt-3 h-[120px] rounded-2xl bg-white/[0.04] p-2">
          <div className="absolute right-3 top-3 rounded-md bg-lime px-1.5 py-0.5 text-[7px] font-bold text-black">+12.4%</div>
          <svg viewBox="0 0 250 110" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="phoneFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#b8ff00" stopOpacity="0.35" />
                <stop offset="1" stopColor="#b8ff00" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d={`${linePath} L250 110 L0 110 Z`}
              fill="url(#phoneFill)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 1.2 }}
            />
            <motion.path
              d={linePath}
              fill="none"
              stroke="#b8ff00"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 2.2, ease: "easeInOut" }}
            />
            <circle cx="250" cy="8" r="3.5" fill="#b8ff00" />
            <circle cx="250" cy="8" r="3.5" fill="#b8ff00" className="pulse-ring" style={{ transformOrigin: "250px 8px" }} />
          </svg>
        </div>

        <div className="mt-3 flex gap-2">
          <div className="flex-1 rounded-xl bg-lime py-2 text-center text-[9px] font-bold text-black">Deposit</div>
          <div className="flex-1 rounded-xl bg-white/10 py-2 text-center text-[9px] font-semibold text-white">Withdraw</div>
        </div>

        <div className="mt-4 text-[9px] font-medium text-white">Activity</div>
        {[
          ["Bought ETH", "+0.482", "text-lime"],
          ["Staking reward", "+0.014", "text-lime"],
          ["Sent to vault", "−1.200", "text-white/60"],
        ].map(([a, b, c], i) => (
          <motion.div
            key={a}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2 + i * 0.2 }}
            className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2"
          >
            <span className="text-white/80">{a}</span>
            <span className={`font-semibold ${c}`}>{b}</span>
          </motion.div>
        ))}
      </div>
    </PhoneShell>
  );
}

function PhoneTwo() {
  return (
    <PhoneShell className="h-[440px] w-[214px]">
      <div className="relative flex h-full flex-col px-5 pt-14">
        <div className="absolute -right-8 top-16 h-32 w-32 rounded-full bg-lime/20 blur-3xl" />
        <div className="flex gap-2">
          <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="flex h-10 w-10 items-center justify-center rounded-full bg-lime/90 text-base font-bold text-black">₿</motion.div>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }} className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-base font-bold text-white ring-1 ring-white/20">Ł</motion.div>
        </div>
        <div className="mt-7 font-display text-[22px] font-semibold leading-[1.15] text-white">
          Join to
          <br />
          building
          <br />
          <span className="text-lime">the future.</span>
        </div>
        <p className="mt-3 text-[8.5px] leading-relaxed text-white/45">
          Manage all your digital assets in one secure, insured and effortless place.
        </p>
        <div className="mt-auto pb-7">
          <div className="rounded-xl bg-lime py-2.5 text-center text-[10px] font-bold text-black">Sign in</div>
          <div className="mt-2.5 text-center text-[8px] text-white/40">Create an account</div>
        </div>
      </div>
    </PhoneShell>
  );
}

export default function Phones() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mx, my]);

  const x1 = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const y1 = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const x2 = useTransform(sx, [-0.5, 0.5], [28, -28]);
  const y2 = useTransform(sy, [-0.5, 0.5], [18, -18]);
  const rot = useTransform(sx, [-0.5, 0.5], [-4, 4]);

  return (
    <div className="relative mx-auto h-[620px] w-full max-w-[560px] select-none">
      {/* Floor glow */}
      <div className="absolute bottom-6 left-1/2 h-24 w-[420px] -translate-x-1/2 rounded-[50%] bg-lime/20 blur-3xl" />

      {/* Orbit rings */}
      <svg viewBox="0 0 560 620" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="orbitGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#b8ff00" stopOpacity="0" />
            <stop offset="0.5" stopColor="#b8ff00" stopOpacity="1" />
            <stop offset="1" stopColor="#b8ff00" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <g transform="rotate(-24 280 310)">
          <motion.ellipse
            cx="280" cy="310" rx="285" ry="108"
            fill="none" stroke="url(#orbitGrad)" strokeWidth="1.6"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, delay: 0.8, ease: "easeInOut" }}
          />
          <circle r="6" fill="#b8ff00">
            <animateMotion dur="9s" repeatCount="indefinite" path="M565 310 A285 108 0 1 1 -5 310 A285 108 0 1 1 565 310" />
          </circle>
        </g>
        <g transform="rotate(32 280 330)">
          <motion.ellipse
            cx="280" cy="330" rx="250" ry="80"
            fill="none" stroke="url(#orbitGrad)" strokeWidth="1.2" strokeDasharray="2 7"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1.4 }}
          />
          <circle r="4.5" fill="#fff">
            <animateMotion dur="13s" repeatCount="indefinite" path="M530 330 A250 80 0 1 0 30 330 A250 80 0 1 0 530 330" />
          </circle>
        </g>
      </svg>

      <motion.div
        style={{ x: x1, y: y1, rotate: rot }}
        initial={{ opacity: 0, y: 120, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease, delay: 0.5 }}
        className="absolute left-4 top-0 z-10 sm:left-8"
      >
        <motion.div animate={{ y: [0, -14, 0], rotate: [-4, -2, -4] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}>
          <PhoneOne />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: x2, y: y2 }}
        initial={{ opacity: 0, y: 160, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease, delay: 0.75 }}
        className="absolute right-0 top-[150px] z-20 sm:right-2"
      >
        <motion.div animate={{ y: [0, 16, 0], rotate: [14, 11, 14] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}>
          <PhoneTwo />
        </motion.div>
      </motion.div>
    </div>
  );
}
