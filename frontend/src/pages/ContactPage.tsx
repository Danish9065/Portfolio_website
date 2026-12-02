import { ContactForm } from "../components/ContactForm";
import { RevealSection } from "../components/RevealSection";
import { SectionHeader } from "../components/SectionHeader";

export function ContactPage({ embedded = false }: { embedded?: boolean }) {
  return (
    <RevealSection className="container-shell grid items-start gap-8 pb-8 pt-14 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <SectionHeader as={embedded ? "h2" : "h1"} eyebrow="Contact" title="Let’s talk" body="Get in touch about a role, a freelance project, or a technical question." />
        <a href="mailto:danish90654@gmail.com" className="break-all text-accent underline-offset-4 hover:underline">danish90654@gmail.com</a>
      </div>
      <ContactForm />
    </RevealSection>
  );
}
