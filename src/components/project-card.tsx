"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";
import { ProjectArtwork } from "@/components/project-artwork";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: Math.min(index * 0.07, 0.28) }}
      whileHover={reduceMotion ? undefined : { y: -7, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
    >
      <Link href={`/case-study/${project.slug}`} className="project-card-link">
        <div className="project-card-top">
          <span className="project-number">{project.number} / SELECTED WORK</span>
          <span className="project-arrow"><ArrowUpRight size={18} /></span>
        </div>
        <ProjectArtwork slug={project.slug} title={project.title} />
        <div className="project-card-copy">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
          </div>
          <span className="project-period">{project.period}</span>
        </div>
        <div className="project-card-tags">
          {project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
          {project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}
        </div>
      </Link>
    </motion.article>
  );
}
