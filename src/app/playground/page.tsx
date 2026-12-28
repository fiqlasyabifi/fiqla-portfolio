import { HeroArt } from "@/components/hero-art";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, FileText, Lightbulb } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxSticker } from "@/components/parallax-sticker";
import { SectionHeading } from "@/components/section-heading";
import { publications } from "@/data/publications";

export const metadata: Metadata = { title: "Playground", description: "Research publications, experiments, and community projects by Fiqla Syabifi." };

const playgroundItems = [
  { title: "MIT App Inventor Learning Module", kind: "Community learning material", detail: "A visual programming module prepared for a high-school student training session in Jonggol.", icon: BookOpen, color: "yellow" },
  { title: "Wordwall Training Module", kind: "Community learning material", detail: "A practical guide to creating interactive learning activities for teachers in Kepulauan Seribu.", icon: FileText, color: "pink" },
  { title: "Academic Workflow Documentation", kind: "Process documentation", detail: "A four-stage procedure map and supporting documentation for Seminar Proposal and Thesis administration.", icon: Lightbulb, color: "blue" },
];

export default function PlaygroundPage() {
  return (
    <>
      <section className="page-hero section-pad playground-hero">
        <span className="eyebrow">THE SIDE QUESTS / PLAYGROUND</span>
        <h1>Notes, ideas<br /><span>& other things.</span></h1>
        <p className="page-hero-lead">Research, learning materials, experiments, and activities that sit alongside my software projects.</p>
        <HeroArt cards={[
          { big: "IoT", caption: "experiments" },
          { big: "3", caption: "learning materials & docs" },
          { big: "4", caption: "journal publications" },
        ]} />
        <ParallaxSticker className="playground-sticker sticker sticker-blue" speed={34} rotate={6}>KEEP<br />EXPLORING ↗</ParallaxSticker>
      </section>

      <section className="publications-section section-pad">
        <Reveal><SectionHeading eyebrow="01 / RESEARCH & PUBLICATIONS" title="Ideas written down." note="Journal publications connected to networking, AI systems, and community technology education." /></Reveal>
        <div className="publication-list">
          {publications.map((publication, index) => (
            <Reveal key={publication.href} delay={index * 0.06} className="publication-item">
              <span className="publication-number">0{index + 1}</span>
              <div className="publication-main"><h3>{publication.title}</h3><p>{publication.journal} · {publication.detail}</p><span>{publication.role} · {publication.accreditation}</span></div>
              <a href={publication.href} target="_blank" rel="noreferrer" aria-label={`Open publication ${publication.title}`}><ArrowUpRight size={18} /></a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="playground-cards-section section-pad paper-grid">
        <Reveal><SectionHeading eyebrow="02 / OTHER WORKS" title="Small things, real learning." note="A few supporting works that show how I document, teach, and organize knowledge." /></Reveal>
        <div className="playground-grid">
          {playgroundItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08} className={`playground-card playground-${item.color}`}>
                <div className="playground-card-top"><span>NOTE / 0{index + 1}</span><Icon size={22} /></div>
                <h3>{item.title}</h3><span className="playground-kind">{item.kind}</span><p>{item.detail}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="playground-bottom section-pad">
        <span className="eyebrow">ALWAYS A WORK IN PROGRESS</span>
        <h2>There&apos;s always<br /><span>something to learn.</span></h2>
      </section>
    </>
  );
}