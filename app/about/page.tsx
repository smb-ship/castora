import PageHead from "@/components/PageHead";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/Reveal";
export const metadata = { title: "About — CASTORA" };
const values = [["Craft", "We champion talent who take the work seriously."], ["Trust", "Clear communication and fair representation, always."], ["Range", "From intimate portraits to large productions."]];
const team = [["Elena Marlowe", "Founder & Head of Casting"], ["Idris Kane", "Director of Talent"], ["Yuki Sato", "Production Liaison"]];
export default function About() {
  return (<><PageHead eyebrow="About" title="Casting with a point of view" />
    <section className="grid gap-10 px-6 pb-24 md:grid-cols-12 md:px-12"><p className="font-display text-3xl leading-snug md:col-span-7 md:text-4xl">Founded in 2014 (fictionally), CASTORA grew from a small London studio into an international agency trusted by directors, photographers and brands. We pair a sharp editorial eye with the practical discipline production teams rely on.</p></section>
    <section className="bg-ink px-6 py-24 text-ivory md:px-12"><h2 className="font-display text-5xl">Values</h2><div className="mt-12 grid gap-10 md:grid-cols-3">{values.map(([t, d]) => <Reveal key={t}><h3 className="font-display text-3xl">{t}</h3><p className="mt-3 text-ivory/60">{d}</p></Reveal>)}</div></section>
    <section className="px-6 py-24 md:px-12"><h2 className="font-display text-5xl">Team (fictional)</h2><div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3">{team.map(([n, r], i) => <div key={n}><div className="aspect-[4/5] bg-charcoal"><Portrait tone={i + 2} variant={i} src={`/team/${i + 1}.jpg`} label={n} /></div><p className="mt-3 font-display text-2xl">{n}</p><p className="text-sm text-stone">{r}</p></div>)}</div></section></>);
}
