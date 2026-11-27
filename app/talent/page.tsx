import talent from "@/data/talent.json";
import TalentDirectory from "@/components/TalentDirectory";
import PageHead from "@/components/PageHead";
export const metadata = { title: "Talent — CASTORA" };
export default function TalentPage() {
  return (<><PageHead eyebrow="Directory" title="Our talent">Models, actors, presenters and creators. All profiles are fictional.</PageHead><div className="px-6 pb-28 md:px-12"><TalentDirectory talent={talent} /></div></>);
}
