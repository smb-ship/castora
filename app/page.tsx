import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import talent from "@/data/talent.json";
import castings from "@/data/castings.json";
import Portrait from "@/components/Portrait";
import TalentCard from "@/components/TalentCard";
import Reveal from "@/components/Reveal";
export default function Home() {
  const services = [["Casting direction", "Full-service casting for film, series, commercials and campaigns."], ["Talent representation", "Career guidance and bookings for models, actors, presenters and creators."], ["Production support", "Shortlists, self-tape coordination, fittings and on-set talent management."]];
  return (
    <>
      <section className="relative grid min-h-screen items-end overflow-hidden bg-ink px-6 pb-14 pt-32 text-ivory md:grid-cols-12 md:px-12">
        <div className="absolute right-6 top-28 hidden h-[62vh] w-[26vw] md:block"><Portrait tone={0} src="/hero/1.jpg" label="Featured talent" /></div>
        <div className="absolute right-[32vw] top-44 hidden h-[40vh] w-[15vw] md:block"><Portrait tone={4} variant={1} src="/hero/2.jpg" label="Featured talent" /></div>
        <div className="relative md:col-span-8">
          <p className="eyebrow text-ivory/60">Casting &amp; Talent Agency · Est. 2014 (fictional)</p>
          <h1 className="mt-6 font-display text-[16vw] leading-[0.85] md:text-[10vw]">Faces that<br />carry the frame.</h1>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/talent" className="bg-ivory px-8 py-4 text-ink transition hover:bg-white"><span className="eyebrow">Explore talent</span></Link>
            <Link href="/casting" className="border border-ivory/40 px-8 py-4 transition hover:border-ivory"><span className="eyebrow">Current castings</span></Link>
          </div>
        </div>
      </section>
      <section className="grid gap-10 px-6 py-28 md:grid-cols-12 md:px-12">
        <Reveal className="md:col-span-4"><p className="eyebrow text-stone">The agency</p></Reveal>
        <Reveal className="md:col-span-7" delay={0.1}><p className="font-display text-3xl leading-snug md:text-5xl">CASTORA connects directors, photographers, production companies and brands with exceptional talent, chosen for presence, craft and reliability.</p><Link href="/about" className="eyebrow link-u mt-8 inline-block">Our story</Link></Reveal>
      </section>
      <section className="px-6 pb-28 md:px-12">
        <div className="mb-10 flex items-end justify-between"><h2 className="font-display text-5xl">Featured talent</h2><Link href="/talent" className="eyebrow link-u">View all</Link></div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">{talent.slice(0, 4).map((t, i) => <Reveal key={t.slug} delay={i * 0.08} className={i % 2 ? "md:mt-16" : ""}><TalentCard t={t} /></Reveal>)}</div>
      </section>
      <section className="bg-charcoal px-6 py-28 text-ivory md:px-12">
        <div className="mb-10 flex items-end justify-between"><h2 className="font-display text-5xl">Open castings</h2><Link href="/casting" className="eyebrow link-u">All castings</Link></div>
        <ul className="divide-y divide-ivory/20 border-y border-ivory/20">{castings.slice(0, 3).map((c) => (
          <li key={c.id}><Link href="/casting" className="group flex items-center justify-between gap-6 py-8"><div><span className="eyebrow text-ivory/50">{c.type} · {c.location}</span><p className="mt-2 font-display text-3xl">{c.title}</p></div><ArrowUpRight className="shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></Link></li>))}</ul>
      </section>
      <section className="px-6 py-28 md:px-12">
        <h2 className="font-display text-5xl">Services</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">{services.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><p className="eyebrow text-stone">0{i + 1}</p><h3 className="mt-3 font-display text-3xl">{t}</h3><p className="mt-3 text-stone">{d}</p></Reveal>)}</div>
      </section>
      <section className="bg-ink px-6 py-32 text-center text-ivory md:px-12">
        <h2 className="mx-auto max-w-4xl font-display text-6xl leading-none md:text-8xl">Let&apos;s cast your next story.</h2>
        <Link href="/contact" className="mt-12 inline-block bg-ivory px-10 py-5 text-ink"><span className="eyebrow">Start an enquiry</span></Link>
      </section>
    </>
  );
}
