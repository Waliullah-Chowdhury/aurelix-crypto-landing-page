import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Platform from "./components/Platform";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const m = (e: MouseEvent) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full bg-lime/[0.07] blur-[100px] md:block"
    />
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Ticker />
        <Services />
        <Stats />
        <Platform />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
