import Link from "next/link";
import { notFound } from "next/navigation";
import talent from "@/data/talent.json";
import Portrait from "@/components/Portrait";
export function generateStaticParams() { return talent.map((t) => ({ slug: t.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) { const t = talent.find((x) => x.slug === params.slug); return { title: t ? `${t.name} — CASTORA` : "Talent — CASTORA" }; }
export default function Profile({ params }: { params: { slug: string } }) {
  const t = talent.find((x) => x.slug === params.slug);
  if (!t) notFound();
  return (
    <article className="px-6 pb-28 pt-32 md:px-12">
      <Link href="/talent" className="eyebrow link-u">← All talent</Link>
      <div className="mt-10 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6"><div className="aspect-[4/5] overflow-hidden bg-charcoal"><Portrait tone={t.tone} label={t.name} src={`/talent/${t.slug}/1.jpg`} /></div></div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="eyebrow text-stone">{t.category} · {t.location}</p>
          <h1 className="mt-4 font-display text-6xl leading-none md:text-7xl">{t.name}</h1>
          <p className="mt-6 font-display text-2xl">{t.tagline}</p><p className="mt-4 text-stone">{t.bio}</p>
          <h2 className="eyebrow mt-10 text-stone">Skills</h2><p className="mt-2">{t.skills.join(" · ")}</p>
          <h2 className="eyebrow mt-10 text-stone">Experience (fictional)</h2><ul className="mt-2 space-y-1">{t.experience.map((e) => <li key={e}>{e}</li>)}</ul>
          <h2 className="eyebrow mt-10 text-stone">Attributes (fictional)</h2>
          <dl className="mt-2 grid grid-cols-2 gap-y-2 text-sm">{Object.entries(t.attributes).map(([k, v]) => <div key={k} className="contents"><dt className="text-stone">{k}</dt><dd>{v}</dd></div>)}</dl>
          <Link href="/contact" className="mt-12 inline-block bg-ink px-8 py-4 text-ivory"><span className="eyebrow">Enquire about {t.name.split(" ")[0]}</span></Link>
        </div>
      </div>
      <h2 className="mt-24 font-display text-4xl">Portfolio</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{[0, 1, 2].map((v) => <div key={v} className={`aspect-[4/5] overflow-hidden bg-charcoal ${v === 1 ? "md:mt-12" : ""}`}><Portrait tone={t.tone + v + 1} variant={v} src={`/talent/${t.slug}/${v + 2}.jpg`} label={`${t.name}, image ${v + 2}`} /></div>)}</div>
    </article>
  );
}
