import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Yasir Rasool for collaborations, teaching inquiries, web development projects, or to learn more about The Khadeejah of Kashmir.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          subtitle="Have a question, a project in mind, or just want to say hello? Fill out the form or reach out directly."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Card className="p-6 sm:p-8">
              <ContactForm />
            </Card>
          </FadeIn>
          <FadeIn delay={0.1} className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-foreground/70 transition-colors hover:text-emerald dark:hover:text-gold-soft"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Location</p>
                <p className="text-sm text-foreground/70">{siteConfig.location}</p>
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-foreground">Connect</p>
              <SocialLinks />
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
