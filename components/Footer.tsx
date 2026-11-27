import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-20 text-ivory md:px-12">
      <div className="grid gap-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl tracking-[0.3em]">CASTORA</p>
          <p className="mt-4 max-w-xs text-sm text-ivory/60">A fictional premium casting and talent agency. Portfolio demonstration project.</p>
        </div>
        <ul className="space-y-2 text-sm">
          {[["Talent", "/talent"], ["Casting", "/casting"], ["Submit talent", "/submit"], ["About", "/about"], ["Contact", "/contact"]].map(([l, h]) => (
            <li key={h}><Link href={h} className="link-u">{l}</Link></li>
          ))}
        </ul>
        <div className="space-y-3 text-sm">
          <p className="flex items-center gap-2"><Mail size={16} /> hello@castora.example (demo)</p>
          <p className="flex gap-4"><a href="#" aria-label="Instagram (demo link)"><Instagram size={18} /></a><a href="#" aria-label="LinkedIn (demo link)"><Linkedin size={18} /></a></p>
        </div>
      </div>
      <p className="mt-16 text-xs text-ivory/40">© 2026 CASTORA. All names, productions and details are fictional. No submissions are sent to a real agency.</p>
    </footer>
  );
}
