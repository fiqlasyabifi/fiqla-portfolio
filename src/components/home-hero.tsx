"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Sparkles,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { useRef } from "react";
import { siteConfig } from "@/lib/site";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -65]
  );

  const collageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 85]
  );

  const stickerRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [-5, 5]
  );

  return (
    <section
      ref={sectionRef}
      className="hero-section paper-grid"
    >
      {/* TOP INFORMATION */}
      <div className="hero-topline">
        <span>
          <i className="status-dot" />
          OPEN TO INTERNSHIP OPPORTUNITIES
        </span>

        <span>
          INFORMATION SYSTEMS & TECHNOLOGY / UNJ
        </span>
      </div>

      {/* MAIN HERO */}
      <motion.div
        className="hero-main"
        style={{
          y: reduceMotion ? 0 : titleY,
        }}
      >
        {/* TOP SCRAPBOOK LABELS */}
        <div className="hero-label-row">
          <span className="hero-hand-note hero-note-left">
            made things
          </span>

          <div className="hero-kicker sticker sticker-blue">
            <Sparkles size={13} />
            HELLO, WORLD!
          </div>

          <span className="hero-hand-note hero-note-right">
            sweat the details
          </span>
        </div>

        {/* INTRODUCTION */}
        <p className="hero-pretitle">
          my name is
        </p>

        {/* MAIN NAME + HAND-DRAWN ARROWS */}
        <div className="hero-name-wrap">
          {/* LEFT ARROW */}
          <svg
            className="hero-arrow hero-arrow-left"
            viewBox="0 0 140 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 74 C35 49, 61 29, 122 17"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M102 8 L124 16 L107 32"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* NAME */}
          <h1 aria-label="Fiqla">
            <span className="hero-name-frame">
              FIQLA
            </span>
          </h1>

          {/* RIGHT ARROW */}
          <svg
            className="hero-arrow hero-arrow-right"
            viewBox="0 0 140 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M132 74 C103 48, 76 28, 18 17"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M39 8 L16 16 L34 32"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* SMALL DECORATIVE STAR */}
          <span className="hero-name-star" aria-hidden="true">
            ✳
          </span>
        </div>

        {/* TAGLINE */}
        <div className="hero-tagline-row">
          <span className="mini-label sticker sticker-yellow">
            BUILD / CONNECT / LEARN
          </span>

          <p>
            Turning ideas and requirements
            <br className="desktop-only" />
            into functional digital solutions.
          </p>

          <span className="hero-scribble">
            nice to meet you!
          </span>
        </div>

        {/* ACTION BUTTONS */}
        <div className="hero-actions">
          <Link
            href="/case-study"
            className="button button-dark"
          >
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

      {/* SCRAPBOOK COLLAGE */}
      <motion.div
        className="hero-collage"
        style={{
          y: reduceMotion ? 0 : collageY,
        }}
        aria-hidden="true"
      >
        {/* LEFT POLAROID */}
        <motion.div
          className="polaroid polaroid-left"
          whileHover={
            reduceMotion
              ? undefined
              : {
                  rotate: -3,
                  scale: 1.06,
                  y: -5,
                }
          }
        >
          <div className="polaroid-art polaroid-art-photo">
            <span>curious mind</span>
            <b>01</b>
          </div>

          <p>learning by building</p>
        </motion.div>

        {/* PINK STICKY NOTE */}
        <motion.div
          className="sticker sticker-pink hero-sticker"
          style={{
            rotate: reduceMotion ? 3 : stickerRotate,
          }}
          whileHover={
            reduceMotion
              ? undefined
              : { scale: 1.08, rotate: 6 }
          }
        >
          ideas
          <br />
          in progress
          <span className="sticker-spark">✳</span>
        </motion.div>

        {/* RIGHT POLAROID */}
        <motion.div
          className="polaroid polaroid-right"
          whileHover={
            reduceMotion
              ? undefined
              : {
                  rotate: 4,
                  scale: 1.06,
                  y: -5,
                }
          }
        >
          <div className="polaroid-art polaroid-art-code">
            <span>{"{ }"}</span>
            <b>code / craft</b>
          </div>

          <p>make it make sense</p>
        </motion.div>
      </motion.div>

      {/* BOTTOM INFORMATION */}
      <a
        className="scroll-cue"
        href="#selected-work"
      >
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