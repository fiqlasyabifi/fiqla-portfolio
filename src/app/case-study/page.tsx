import { HeroArt } from "@/components/hero-art";
import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Case Study", description: "Selected software development, AI integration, mobile, and IoT projects by Fiqla Syabifi." };

export default function CaseStudyPage() {
  return (
    <>
      <section className="page-hero section-pad case-hero">
        <span className="eyebrow">THE PROJECT NOTEBOOK / 01—07</span>
        <h1>Things I&apos;ve<br /><span>worked on.</span></h1>
        <p className="page-hero-lead">Projects across web, mobile, AI, and connected systems. Each one taught me something different about turning ideas into working products.</p>
        <HeroArt cards={[
          { src: "/images/projects/smart-traffic-light.svg", caption: "IoT" },
          { src: "/images/projects/greenlytics.svg", caption: "mobile" },
          { src: "/images/projects/sipd.svg", caption: "web" },
        ]} />
        <span className="case-hero-stamp sticker sticker-yellow">SELECTED<br />WORKS ✳</span>
      </section>
      <section className="case-list-section section-pad">
        <Reveal><SectionHeading eyebrow="ALL PROJECTS" title="Built, tested, learned." note="Choose a project to explore its context, my role, contributions, stack, and outcomes." /></Reveal>
        <div className="project-grid">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>
    </>
  );
}