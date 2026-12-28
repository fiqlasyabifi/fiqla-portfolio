import type { Metadata } from "next";
import { ArrowUpRight, Github, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { ParallaxSticker } from "@/components/parallax-sticker";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="contact-page section-pad paper-grid">
      <div className="contact-top"><span className="eyebrow">THE DOOR IS OPEN / CONTACT</span><span className="contact-number">05 — 05</span></div>
      <Reveal className="contact-main">
        <ParallaxSticker className="contact-smiley sticker sticker-yellow" speed={22} rotate={-8}>☺</ParallaxSticker>
        <h1>Let&apos;s<br /><span>talk.</span></h1>
        <p>Have an opportunity, a project idea, or just want to exchange thoughts about technology? My inbox is open.</p>
        <a href={`mailto:${siteConfig.email}?subject=Hello%20Fiqla`} className="button button-dark contact-email">Say hello <ArrowUpRight size={17} /></a>
        <a href="/cv/fiqla-syabifi-cv.pdf" download className="button button-outline contact-cv">Download CV</a>
      </Reveal>
      <div className="contact-cards">
        <a href={`mailto:${siteConfig.email}`} className="contact-card"><Mail size={20} /><span>EMAIL</span><strong>{siteConfig.email}</strong><ArrowUpRight size={16} /></a>
        <a href={siteConfig.github} target="_blank" rel="noreferrer" className="contact-card"><Github size={20} /><span>GITHUB</span><strong>github.com/fiqlasyabifi</strong><ArrowUpRight size={16} /></a>
        <div className="contact-card"><MapPin size={20} /><span>BASED IN</span><strong>{siteConfig.location}</strong></div>
      </div>
      <div className="contact-bottom-note">NO PRESSURE, JUST A GOOD CONVERSATION.</div>
    </section>
  );
}