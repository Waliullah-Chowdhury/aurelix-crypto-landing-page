export default function Footer() {
  const cols = [
    { h: "Platform", l: ["Trade", "Stake", "Vault", "Cards"] },
    { h: "Company", l: ["About", "Careers", "Press", "Contact"] },
    { h: "Legal", l: ["Terms", "Privacy", "Security", "Licenses"] },
  ];
  return (
    <footer className="border-t border-white/10 px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <div className="font-display text-lg font-semibold text-lime">
            AURELIX<span className="text-white">.</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/40">
            The private, insured and lightning-fast platform for investing in your digital future.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">{c.h}</div>
            <ul className="mt-5 space-y-3">
              {c.l.map((x) => (
                <li key={x}>
                  <a href="#home" className="text-sm text-white/70 transition-colors hover:text-lime">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/30 sm:flex-row">
        <span>© 2026 Aurelix Capital. All rights reserved.</span>
        <span>Crypto assets are volatile. Invest responsibly.</span>
      </div>
    </footer>
  );
}
