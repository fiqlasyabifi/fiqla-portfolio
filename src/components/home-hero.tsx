"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Sparkles } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { RoleRotator } from "@/components/role-rotator";
import { siteConfig } from "@/lib/site";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax is deliberately subtle so decorative elements stay in their lanes.
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const stickerRotate = useTransform(scrollYProgress, [0, 1], [4, -2]);

  return (
    <section ref={sectionRef} className="hero-section paper-grid">
      <div className="hero-topline">
        <span>
          <i className="status-dot" />
          OPEN TO INTERNSHIP OPPORTUNITIES
        </span>
        <span>INFORMATION SYSTEMS &amp; TECHNOLOGY / UNJ</span>
      </div>

      {/* Central introduction */}
      <motion.div
        className="hero-main"
        style={{ y: reduceMotion ? 0 : titleY }}
      >
        <div className="hero-label-row">
          <span className="hero-hand-note hero-note-left">made things</span>

          <div className="hero-kicker sticker sticker-blue">
            <Sparkles size={13} />
            <RoleRotator />
          </div>

          <span className="hero-hand-note hero-note-right">sweat the details</span>
        </div>

        <p className="hero-pretitle">my name is</p>

        <div className="hero-name-wrap">
          <svg
            className="hero-arrow hero-arrow-left"
            viewBox="0 0 140 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 74 C35 49, 61 29, 122 17"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M102 8 L124 16 L107 32"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h1 aria-label="Fiqla">
            <span className="hero-name-frame">FIQLA</span>
          </h1>

          <svg
            className="hero-arrow hero-arrow-right"
            viewBox="0 0 140 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M132 74 C103 48, 76 28, 18 17"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M39 8 L16 16 L34 32"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="hero-name-star" aria-hidden="true">✳</span>
        </div>

        <div className="hero-tagline-row">
          <span className="mini-label sticker sticker-yellow">
            BUILD / CONNECT / LEARN
          </span>

          <p>
            Turning ideas and requirements
            <br className="desktop-only" />
            into functional digital solutions.
          </p>

          <span className="hero-scribble">nice to meet you!</span>
        </div>

        <div className="hero-actions">
          <Link href="/case-study" className="button button-dark">
            Explore my work
            <ArrowUpRight size={16} />
          </Link>

          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="button button-outline"
          >
            <Github size={16} />
            GitHub
          </a>
        </div>
      </motion.div>

      {/* Photo collage: replace the two local images with personal photos later. */}
      <motion.div
        className="hero-collage"
        style={{ y: reduceMotion ? 0 : collageY }}
        aria-hidden="true"
      >
        <motion.figure
          className="polaroid polaroid-left"
          whileHover={
            reduceMotion ? undefined : { rotate: -3, scale: 1.035, y: -5 }
          }
        >
          <div className="polaroid-photo polaroid-photo-portrait">
            <Image
              src="/images/profile/profile-placeholder.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 680px) 112px, (max-width: 900px) 180px, 290px"
            />
          </div>
          <figcaption>learning by building <span>✳</span></figcaption>
        </motion.figure>

        <motion.div
          className="sticker sticker-pink hero-sticker"
          style={{ rotate: reduceMotion ? 4 : stickerRotate }}
          whileHover={reduceMotion ? undefined : { scale: 1.055, rotate: 7 }}
        >
          ideas
          <br />
          in progress
          <span className="sticker-spark">✳</span>
        </motion.div>

        <motion.figure
          className="polaroid polaroid-right"
          whileHover={
            reduceMotion ? undefined : { rotate: 4, scale: 1.035, y: -5 }
          }
        >
          <div className="polaroid-photo polaroid-photo-workspace">
            <Image
              src="/images/profile/coding-workspace.jpg"
              alt=""
              fill
              sizes="(max-width: 680px) 104px, (max-width: 900px) 160px, 250px"
            />
          </div>
          <figcaption>ideas becoming systems</figcaption>
        </motion.figure>

        {/* Small hand-drawn marks around the photo collage */}
        <svg className="hero-photo-doodle hero-photo-doodle-left" viewBox="0 0 70 55" fill="none" aria-hidden="true">
          <path d="M8 42 L2 20 M25 31 L22 5 M43 34 L52 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <svg className="hero-photo-doodle hero-photo-doodle-right" viewBox="0 0 70 55" fill="none" aria-hidden="true">
          <path d="M8 42 L2 20 M25 31 L22 5 M43 34 L52 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Loose pink doodle at the bottom-left, like a notebook pen mark */}
      <svg className="hero-bottom-scribble" viewBox="0 0 220 130" fill="none" aria-hidden="true">
        <path
          d="M-12 89 C20 32 75 20 99 46 C124 74 73 113 61 91 C49 68 107 38 142 65 C177 92 152 127 125 119"
          stroke="#ef9ab5"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      <a className="scroll-cue" href="#selected-work">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>

      <div className="hero-side-note">
        JAKARTA, INDONESIA
        <br />
        BUILDING THINGS THAT MATTER.
      </div>
    </section>
  );
}