"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
export type Field = { name: string; label: string; type: "text" | "email" | "url" | "textarea" | "select" | "file"; options?: string[]; required?: boolean };
export default function Form({ fields, submitLabel, consent, successTitle, initial = {} }: { fields: Field[]; submitLabel: string; consent?: string; successTitle: string; initial?: Record<string, string> }) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [files, setFiles] = useState<File[]>([]);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  function validate() {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.type === "file") {
        if (files.some((x) => !x.type.startsWith("image/") || x.size > 5_000_000)) e[f.name] = "Images only, up to 5 MB each.";
        continue;
      }
      if (f.required && !v) e[f.name] = "This field is required.";
      else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) e[f.name] = "Enter a valid email address.";
      else if (v && f.type === "url" && !/^https?:\/\/.+\..+/.test(v)) e[f.name] = "Enter a full link starting with https://";
    }
    if (consent && !agree) e.consent = "Consent is required to continue.";
    return e;
  }
  if (done) return (
    <div role="status" className="border border-ink/30 p-10">
      <CheckCircle2 className="mb-4" />
      <h3 className="font-display text-3xl">{successTitle}</h3>
      <p className="mt-3 max-w-md text-sm text-stone">This is a portfolio demo. Nothing was sent to a real agency, and no data was stored.</p>
      <button className="eyebrow link-u mt-6" onClick={() => { setDone(false); setValues(initial); setFiles([]); setAgree(false); }}>Send another</button>
    </div>
  );
  const input = "w-full border-b border-ink/40 bg-transparent py-3 outline-none focus:border-ink";
  return (
    <form noValidate onSubmit={(ev) => { ev.preventDefault(); const e = validate(); setErrors(e); if (!Object.keys(e).length) setDone(true); }} className="space-y-8">
      <p className="border-l-2 border-ink pl-4 text-sm text-stone">Demo notice: this form validates your input but does not send it anywhere.</p>
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="eyebrow">{f.label}{f.required && " *"}</label>
          {f.type === "textarea" ? (
            <textarea id={f.name} rows={4} className={input} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
          ) : f.type === "select" ? (
            <select id={f.name} className={input} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}>
              <option value="">Select…</option>{f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "file" ? (
            <div className="mt-2 border border-dashed border-ink/40 p-6 text-sm">
              <input id={f.name} type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
              {files.length > 0 && <ul className="mt-3 text-stone">{files.map((x) => <li key={x.name}>{x.name}</li>)}</ul>}
              <p className="mt-2 text-xs text-stone">Files stay in your browser in this demo.</p>
            </div>
          ) : (
            <input id={f.name} type={f.type} className={input} value={values[f.name] ?? ""} onChange={(e) => setValues({ ...values, [f.name]: e.target.value })} />
          )}
          {errors[f.name] && <p role="alert" className="mt-1 text-sm text-red-700">{errors[f.name]}</p>}
        </div>
      ))}
      {consent && (
        <div>
          <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1" />{consent}</label>
          {errors.consent && <p role="alert" className="mt-1 text-sm text-red-700">{errors.consent}</p>}
        </div>
      )}
      <button className="bg-ink px-8 py-4 text-ivory transition hover:bg-charcoal"><span className="eyebrow">{submitLabel}</span></button>
    </form>
  );
}
