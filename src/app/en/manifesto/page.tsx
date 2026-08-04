import type { Metadata } from "next";
import Link from "next/link";

import BlogSiteHeader from "@/components/layout/BlogSiteHeader";
import HtmlLang from "@/components/layout/HtmlLang";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "ICIA Manifesto - Professional association for cellular infrastructure market participants",
  description:
    "ICIA Manifesto: shared quality and safety standards, transparent processes, professional community support and a digital platform for cellular infrastructure construction and modernization market participants."
};

const manifestoParagraphs = [
  "ICIA is a professional association for participants in the construction, modernization and maintenance of cellular infrastructure.",
  "We bring together regional organizations, designers, installers, engineers, coordinators and other specialists who solve real tasks on telecom sites every day.",
  "This work requires experience, responsibility, discipline and trust. Project timelines, worker safety, infrastructure reliability and the reputation of every participant depend on the quality of design, installation, acceptance, logistics and coordination.",
  "We are building ICIA so industry professionals have a shared space for work, development and support.",
  "Today many processes remain fragmented: tasks are managed in chats, requirements differ from project to project, documents and photo reports get lost, issues are tracked manually, and specialists or organizations are often left alone with problems.",
  "ICIA offers a different approach.",
  "We are shaping a professional community where members work by clear rules, use shared quality and safety standards, build verified experience and can rely on association support.",
  "At the center of this environment is the WS ICIA digital platform. It helps organizations and specialists manage projects, sites, tasks, documents, equipment, photo reports, issues and acceptance in one workspace.",
  "For organizations, ICIA is a way to make project management more transparent, strengthen quality and safety control, organize work with specialists and increase customer trust.",
  "For specialists, ICIA is an opportunity to work by clear requirements, record their experience, develop a professional profile, receive community support and take part in a more mature collaboration system.",
  "We believe a strong industry is built not only on technology, but also on people: specialists who work responsibly, organizations ready to develop standards, and a community where experience is shared, mistakes are reviewed, safety becomes normal and quality is proven by real work.",
  "ICIA is not a marketplace for random performers and not a dumping tool. We do not set prices, allocate regions or replace mandatory legal, occupational safety, contractual or SRO requirements where they apply.",
  "We are creating a professional environment where market participants can work more transparently, safely and effectively.",
  "We invite those who want to do more than perform isolated tasks and who want to help shape a more mature and reliable telecom installation market.",
  "ICIA means shared standards, safe work, transparent processes and a professional community for cellular infrastructure market participants."
];

export default function ManifestoPage() {
  return (
    <div className="min-h-screen">
      <HtmlLang lang="en" />
      <BlogSiteHeader locale="en" />

      <main className="mx-auto w-full max-w-4xl px-6 pb-20 pt-32 sm:pt-36">
        <section className="glass rounded-[34px] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
            ICIA Manifesto
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Professional association for cellular infrastructure market participants
          </h1>
          <div className="mt-8 space-y-5 text-base leading-8 text-mutedForeground sm:text-lg">
            {manifestoParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="glass mt-10 rounded-[34px] p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mutedForeground">
            Become part of ICIA
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Join the association
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-mutedForeground sm:text-lg">
            Join the association to work by clear standards, develop your professional
            reputation and help shape a more mature industry environment.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="/en#contact">Become an ICIA member</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/en#contact">Request an organization pilot</a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-white/70 dark:border-white/10 dark:bg-[#0b1224]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-mutedForeground">ICIA</p>
            <p className="text-sm leading-7 text-mutedForeground">
              Professional association for participants in the construction, modernization and
              maintenance of cellular infrastructure.
            </p>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Navigation</p>
            <Link href="/en#about" className="block hover:text-foreground">
              About ICIA
            </Link>
            <Link href="/en#mission" className="block hover:text-foreground">
              Manifesto
            </Link>
            <Link href="/en#platform" className="block hover:text-foreground">
              Platform
            </Link>
            <Link href="/en#geography" className="block hover:text-foreground">
              Geography
            </Link>
            <Link href="/en#contact" className="block hover:text-foreground">
              Contacts
            </Link>
            <Link href="/manifesto" className="block hover:text-foreground">
              Русская версия
            </Link>
          </div>
          <div className="space-y-2 text-sm text-mutedForeground">
            <p className="text-xs uppercase tracking-[0.2em]">Legal note</p>
            <p className="text-xs leading-6">
              ICIA does not replace mandatory legal requirements, contractual obligations,
              government permits, SRO approvals, occupational safety requirements or other
              mandatory procedures where they apply. The association develops professional
              collaboration standards and digital tools for industry participants.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
