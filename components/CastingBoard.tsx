"use client";
import { useRef, useState } from "react";
import Form from "./Form";
type Casting = { id: string; title: string; type: string; production: string; location: string; deadline: string; compensation: string; description: string; requirements: string[] };
export default function CastingBoard({ castings }: { castings: Casting[] }) {
  const [sel, setSel] = useState<Casting | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div>
      <ul className="divide-y divide-ink/20 border-y border-ink/20">
        {castings.map((c) => (
          <li key={c.id} className="grid gap-6 py-10 md:grid-cols-[1fr_1.4fr_auto]">
            <div><span className="eyebrow text-stone">{c.type}</span><h3 className="mt-2 font-display text-3xl">{c.title}</h3><p className="mt-2 text-sm text-stone">{c.production} · {c.location}</p></div>
            <div className="text-sm"><p>{c.description}</p><ul className="mt-3 list-disc pl-5 text-stone">{c.requirements.map((r) => <li key={r}>{r}</li>)}</ul><p className="mt-3">{c.compensation}</p></div>
            <div className="md:text-right"><p className="eyebrow text-stone">Deadline</p><p className="mb-4">{fmt(c.deadline)}</p>
              <button onClick={() => { setSel(c); setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth" }), 50); }} className="bg-ink px-6 py-3 text-ivory transition hover:bg-charcoal"><span className="eyebrow">Apply</span></button></div>
          </li>
        ))}
      </ul>
      <div ref={ref} className="mt-24 scroll-mt-24 max-w-2xl">
        <h2 className="font-display text-4xl">{sel ? `Apply: ${sel.title}` : "Application"}</h2>
        {!sel ? <p className="mt-4 text-stone">Choose a role above to open its application form.</p> : (
          <div className="mt-8"><Form key={sel.id} successTitle="Application received (demo)" submitLabel="Submit application" consent="I confirm my details are accurate and agree to be contacted about this role."
            initial={{ role: sel.title }}
            fields={[{ name: "role", label: "Role", type: "text", required: true }, { name: "name", label: "Full name", type: "text", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "link", label: "Portfolio link", type: "url" }, { name: "note", label: "Why you are right for this role", type: "textarea", required: true }, { name: "images", label: "Images", type: "file" }]} /></div>
        )}
      </div>
    </div>
  );
}
