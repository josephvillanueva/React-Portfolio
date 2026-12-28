import Contact from "../components/contact/Contact";
import { usePage } from "../components/site/usePage";

export default function ContactPage() {
  usePage("Contact", "Get in touch with Joseph Villanueva about Product Owner roles and product work.");
  return (
    <div className="wrap page">
      <h1>Message me</h1>
      <p className="page_lead">I&apos;m looking for Product Owner roles, but you can also message me if you have an idea or a problem you want to talk through.</p>
      <Contact />
    </div>
  );
}
