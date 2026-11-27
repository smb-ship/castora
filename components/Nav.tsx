"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
const links = [["Talent", "/talent"], ["Casting", "/casting"], ["Submit", "/submit"], ["About", "/about"], ["Contact", "/contact"]];
export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
      <nav className="flex items-center justify-between px-6 py-5 md:px-12" aria-label="Main">
        <Link href="/" className="font-display text-xl tracking-[0.3em]">CASTORA</Link>
        <ul className="hidden gap-10 md:flex">
          {links.map(([l, h]) => (
            <li key={h}><Link href={h} className={`eyebrow link-u pb-1 ${path.startsWith(h) ? "opacity-100" : "opacity-80"}`}>{l}</Link></li>
          ))}
        </ul>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 -z-10 flex flex-col justify-center gap-6 bg-ink px-8 text-ivory mix-blend-normal">
            {links.map(([l, h], i) => (
              <motion.div key={h} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 * i }}>
                <Link href={h} className="font-display text-5xl">{l}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
