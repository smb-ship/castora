"use client";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import TalentCard, { Talent } from "./TalentCard";
export default function TalentDirectory({ talent }: { talent: Talent[] }) {
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  useEffect(() => { const id = setTimeout(() => setLoading(false), 450); return () => clearTimeout(id); }, []);
  const cats = ["All", ...Array.from(new Set(talent.map((t) => t.category)))];
  const list = useMemo(() => talent.filter((t) => (cat === "All" || t.category === cat) && `${t.name} ${t.location} ${t.skills.join(" ")}`.toLowerCase().includes(q.toLowerCase())), [talent, q, cat]);
  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-ink/20 py-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`eyebrow border px-4 py-2 transition ${cat === c ? "border-ink bg-ink text-ivory" : "border-ink/30 hover:border-ink"}`}>{c}</button>
          ))}
        </div>
        <label className="flex items-center gap-3 border-b border-ink/40 pb-1 md:w-72">
          <Search size={16} aria-hidden />
          <span className="sr-only">Search talent</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, city or skill" className="w-full bg-transparent text-sm outline-none placeholder:text-stone" />
        </label>
      </div>
      <p className="mt-6 text-sm text-stone" aria-live="polite">{loading ? "Loading talent…" : `${list.length} profile${list.length === 1 ? "" : "s"}`}</p>
      {loading ? (
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/5] animate-pulse bg-ink/10" />)}</div>
      ) : list.length === 0 ? (
        <div className="py-24 text-center"><p className="font-display text-3xl">No talent matches your search.</p><button onClick={() => { setQ(""); setCat("All"); }} className="eyebrow link-u mt-6">Clear filters</button></div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">{list.map((t) => <TalentCard key={t.slug} t={t} />)}</div>
      )}
    </div>
  );
}
