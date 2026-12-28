import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Code2, Layers3, Sparkles } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { ParallaxSticker } from "@/components/parallax-sticker";
import { SectionHeading } from "@/components/section-heading";
import { TechMarquee } from "@/components/tech-marquee";
import { CtaStrip } from "@/components/cta-strip";
import { featuredProjects, projects } from "@/data/projects";

const highlights = [
  { icon: Code2, title: "Build", copy: "Web & mobile application development" },
  { icon: Layers3, title: "Connect", copy: "System integration across different technologies" },
  { icon: BookOpen, title: "Learn", copy: "Research, experimentation, and documentation" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TechMarquee />

      <section className="intro-section section-pad">
        <Reveal className="intro-copy">
          <span className="eyebrow">A QUICK INTRO / 001</span>
          <h2>Curious about how things work. <span>Excited to build what&apos;s next.</span></h2>
          <p>
            I&apos;m an Information Systems and Technology student at Universitas Negeri Jakarta.
            I enjoy translating real needs into clear workflows, practical system designs, and digital products.
          </p>
          <Link href="/about" className="text-link">A little more about me <ArrowUpRight size={15} /></Link>
        </Reveal>
        <ParallaxSticker className="intro-note sticker sticker-yellow" speed={52} rotate={4}>
          <span>currently into</span>
          <strong>software<br />+ systems<br />+ coffee</strong>
          <Sparkles size={20} />
        </ParallaxSticker>
        <div className="intro-doodle" aria-hidden="true">↗</div>
      </section>

      <section id="selected-work" className="work-section section-pad">
        <div className="section-topline">
          <SectionHeading eyebrow="SELECTED WORK / 002" title="A few things I built." note="A collection of projects, systems, and experiments I helped bring to life." />
          <Link href="/case-study" className="button button-outline">All projects <ArrowUpRight size={16} /></Link>
        </div>
        <div className="project-grid project-grid-featured">
          {featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>

      <section className="approach-section section-pad paper-grid">
        <Reveal>
          <SectionHeading eyebrow="HOW I LIKE TO WORK / 003" title="From messy ideas to clearer systems." note="I like understanding the context first, then connecting the right pieces." />
        </Reveal>
        <div className="approach-grid">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.1} className={`approach-card approach-card-${index + 1}`}>
                <span className="approach-index">0{index + 1}</span>
                <div className="approach-icon"><Icon size={22} /></div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </Reveal>
            );
          })}
        </div>
        <ParallaxSticker className="approach-stamp sticker sticker-blue" speed={24} rotate={-8}>THINK<br />MAKE<br />REFINE</ParallaxSticker>
      </section>

      <section className="quick-facts section-pad">
        <Reveal className="quick-facts-title">
          <span className="eyebrow">A FEW NOTES ABOUT ME</span>
          <h2>Not just the code.<br /><span>The thinking behind it.</span></h2>
        </Reveal>
        <div className="facts-list">
          <div><span>01 / EDUCATION</span><strong>Information Systems & Technology</strong><small>Universitas Negeri Jakarta · GPA 3.91</small></div>
          <div><span>02 / INTERESTS</span><strong>Software, mobile, AI & IoT</strong><small>Building and connecting useful systems</small></div>
          <div><span>03 / RESEARCH</span><strong>4 journal publications</strong><small>Networking, AI systems, and community training</small></div>
        </div>
      </section>

      <section className="more-work section-pad">
        <div className="more-work-heading">
          <span className="eyebrow">MORE FROM THE NOTEBOOK</span>
          <p>More experiments, more things to learn.</p>
        </div>
        <div className="more-work-row">
          {projects.filter((project) => !project.featured).map((project) => (
            <Link key={project.slug} href={`/case-study/${project.slug}`} className="more-work-item">
              <span>{project.number}</span><strong>{project.title}</strong><ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="notebook-quote section-pad">
        <span className="quote-mark">“</span>
        <p>Good systems start with <span>good questions.</span></p>
        <span className="quote-caption">A NOTE TO MY FUTURE SELF</span>
      </section>

      <CtaStrip />
    </>
  );
}