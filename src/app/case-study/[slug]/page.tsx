import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { ProjectArtwork } from "@/components/project-artwork";
import { Reveal } from "@/components/reveal";
import { projects, getProject } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <section className="detail-hero section-pad">
        <Link href="/case-study" className="back-link"><ArrowLeft size={15} /> Back to all projects</Link>
        <div className="detail-title-row">
          <div>
            <span className="eyebrow">PROJECT {project.number} / {project.category.toUpperCase()}</span>
            <h1>{project.title}<span className="detail-title-dot">.</span></h1>
            <p className="detail-subtitle">{project.subtitle}</p>
          </div>
          <span className="detail-period sticker sticker-yellow">{project.period}</span>
        </div>
        <ProjectArtwork slug={project.slug} title={project.title} className="detail-artwork" />
        <p className="detail-summary">{project.summary}</p>
        <div className="detail-meta-grid">
          <div><span>MY ROLE</span><strong>{project.role}</strong></div>
          <div><span>PROJECT STATUS</span><strong>{project.status}</strong></div>
          <div><span>TECH STACK</span><strong>{project.stack.slice(0, 5).join(" · ")}{project.stack.length > 5 ? " …" : ""}</strong></div>
        </div>
      </section>

      <section className="detail-content section-pad">
        <div className="detail-main-column">
          <Reveal className="detail-block"><span className="eyebrow">01 / OVERVIEW</span><h2>What is this about?</h2><p>{project.overview}</p></Reveal>
          <Reveal className="detail-block"><span className="eyebrow">02 / THE CHALLENGE</span><h2>The problem to solve.</h2><p>{project.problem}</p></Reveal>
          <Reveal className="detail-block"><span className="eyebrow">03 / MY CONTRIBUTION</span><h2>What I worked on.</h2><ul className="detail-list">{project.contribution.map((item) => <li key={item}><Check size={16} /> <span>{item}</span></li>)}</ul></Reveal>
          <Reveal className="detail-block"><span className="eyebrow">04 / KEY FEATURES</span><h2>Inside the project.</h2><div className="feature-grid">{project.features.map((feature, index) => <div key={feature} className="feature-item"><span>0{index + 1}</span><p>{feature}</p></div>)}</div></Reveal>
          <Reveal className="detail-block"><span className="eyebrow">05 / CHALLENGES & LEARNINGS</span><h2>What made it interesting.</h2><ul className="detail-list">{project.challenges.map((item) => <li key={item}><span className="list-star">✳</span><span>{item}</span></li>)}</ul></Reveal>
          <Reveal className="detail-block detail-outcome"><span className="eyebrow">06 / OUTCOME</span><h2>Where it landed.</h2><p>{project.outcome}</p></Reveal>
          {project.privacyNote && <p className="privacy-note"><strong>Portfolio note:</strong> {project.privacyNote}</p>}
        </div>
        <aside className="detail-sidebar">
          <div className="sidebar-card"><span className="eyebrow">TECH STACK</span><div className="skill-pills">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="sidebar-card"><span className="eyebrow">PROJECT LINKS</span>{project.links?.length ? project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="sidebar-link">{link.label} <ExternalLink size={14} /></a>) : <p className="sidebar-muted">No public link available.</p>}</div>
          <div className="sidebar-card sidebar-note"><span className="eyebrow">A SMALL NOTE</span><p>Every project is a chance to understand a problem better, work with people, and make the next iteration a little clearer.</p></div>
        </aside>
      </section>

      <section className="next-project section-pad">
        <span className="eyebrow">UP NEXT</span>
        <Link href={`/case-study/${nextProject.slug}`}><span>{nextProject.number} / {nextProject.category}</span><h2>{nextProject.title} <ArrowUpRight size={28} /></h2><p>{nextProject.subtitle}</p></Link>
      </section>
    </>
  );
}
