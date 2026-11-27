import castings from "@/data/castings.json";
import CastingBoard from "@/components/CastingBoard";
import PageHead from "@/components/PageHead";
export const metadata = { title: "Casting — CASTORA" };
export default function CastingPage() {
  return (<><PageHead eyebrow="Opportunities" title="Open castings">All productions below are fictional examples.</PageHead><div className="px-6 pb-28 md:px-12"><CastingBoard castings={castings} /></div></>);
}
