import Reveal from "./Reveal";
export default function PageHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (<Reveal className="px-6 pb-12 pt-40 md:px-12"><p className="eyebrow text-stone">{eyebrow}</p><h1 className="mt-4 max-w-4xl font-display text-6xl leading-[0.95] md:text-8xl">{title}</h1>{children && <p className="mt-8 max-w-xl text-stone">{children}</p>}</Reveal>);
}
