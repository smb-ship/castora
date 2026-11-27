import Form from "@/components/Form";
import PageHead from "@/components/PageHead";
export const metadata = { title: "Contact — CASTORA" };
export default function Contact() {
  return (<><PageHead eyebrow="Contact" title="Business enquiries" />
    <div className="grid gap-16 px-6 pb-28 md:grid-cols-2 md:px-12">
      <div className="space-y-4 text-sm"><p>hello@castora.example <span className="text-stone">(demo address)</span></p><p>+00 000 000 0000 <span className="text-stone">(demo number)</span></p><p className="text-stone">Instagram · LinkedIn (demo links)</p><p className="max-w-sm text-stone">Booking talent or casting a production? Tell us about your project and timeline.</p></div>
      <Form successTitle="Message received (demo)" submitLabel="Send enquiry" fields={[{ name: "name", label: "Name", type: "text", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "company", label: "Company", type: "text" }, { name: "msg", label: "Project details", type: "textarea", required: true }]} />
    </div></>);
}
