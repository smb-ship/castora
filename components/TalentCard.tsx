import Link from "next/link";
import Portrait from "./Portrait";
export type Talent = { slug: string; name: string; category: string; location: string; tone: number; tagline: string; bio: string; skills: string[]; experience: string[]; attributes: Record<string, string | undefined> };
export default function TalentCard({ t }: { t: Talent }) {
  return (
    <Link href={`/talent/${t.slug}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden bg-charcoal">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105"><Portrait tone={t.tone} label={t.name} src={`/talent/${t.slug}/1.jpg`} /></div>
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="font-display text-2xl link-u">{t.name}</h3>
        <span className="eyebrow text-stone">{t.category}</span>
      </div>
      <p className="mt-1 text-sm text-stone">{t.location}</p>
    </Link>
  );
}
