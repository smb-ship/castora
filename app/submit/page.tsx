import Form from "@/components/Form";
import PageHead from "@/components/PageHead";
export const metadata = { title: "Submit talent — CASTORA" };
export default function Submit() {
  return (<><PageHead eyebrow="Join" title="Submit talent">Register your profile with CASTORA. This portfolio demo does not send submissions to a real agency.</PageHead>
    <div className="max-w-2xl px-6 pb-28 md:px-12"><Form successTitle="Registration received (demo)" submitLabel="Submit registration" consent="I confirm I am 18 or over and consent to my details being reviewed."
      fields={[{ name: "name", label: "Full name", type: "text", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "cat", label: "Professional category", type: "select", options: ["Model", "Actor", "Presenter", "Creator"], required: true }, { name: "loc", label: "Location", type: "text", required: true }, { name: "link", label: "Portfolio or social link", type: "url" }, { name: "intro", label: "Short introduction", type: "textarea", required: true }, { name: "images", label: "Images", type: "file" }]} /></div></>);
}
