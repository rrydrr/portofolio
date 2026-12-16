import type { Metadata } from "next";
import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/ssr";
import { ContactForm } from "@/components/ui/ContactForm";
import {
  ContactLinkCard,
  type ContactChannel,
} from "@/components/ui/ContactLinkCard";
import { LocalizedText } from "@/components/ui/LocalizedText";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Contact | rrydrr",
  description: "Get in touch with rrydrr for projects and collaborations.",
};

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    label: "Email",
    value: "rrydrr@hotmail.com",
    href: "mailto:rrydrr@hotmail.com",
    external: true,
    icon: <EnvelopeSimpleIcon size={18} aria-hidden="true" />,
  },
  {
    label: "GitHub",
    value: "github.com/rrydrr",
    href: "https://github.com/rrydrr",
    external: true,
    icon: <GithubLogoIcon size={18} aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rrydrr",
    href: "https://www.linkedin.com/in/rrydrr",
    external: true,
    icon: <LinkedinLogoIcon size={18} aria-hidden="true" />,
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-16 sm:py-24">
      <section aria-labelledby="contact-page-heading" className="flex flex-col gap-4">
        <SectionHeader
          eyebrow={<LocalizedText en="Contact" id="Kontak" />}
          title={<LocalizedText en="Get in Touch" id="Hubungi Saya" />}
          headingId="contact-page-heading"
        />
        <p className="max-w-2xl text-base leading-7 text-foreground/65">
          <LocalizedText
            en="Have a project, collaboration, or question in mind? Send a message below or reach out directly through any of these channels."
            id="Punya proyek, rencana kolaborasi, atau pertanyaan? Kirim pesan di bawah ini atau hubungi langsung melalui kanal berikut."
          />
        </p>
      </section>

      <section className="grid items-start gap-8 md:grid-cols-[1.15fr_0.85fr]">
        <ContactForm />

        <div className="flex flex-col gap-3">
          {CONTACT_CHANNELS.map((channel) => (
            <ContactLinkCard key={channel.label} channel={channel} />
          ))}
        </div>
      </section>
    </main>
  );
}
