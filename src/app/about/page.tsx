import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Lightbulb,
  Network,
  Target,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxSticker } from "@/components/parallax-sticker";
import { SectionHeading } from "@/components/section-heading";
import { CtaStrip } from "@/components/cta-strip";

export const metadata: Metadata = { title: "About" };

const skillGroups = [
  { title: "Programming Languages", items: ["Python", "PHP", "JavaScript", "TypeScript", "Kotlin", "Java", "C/C++"] },
  { title: "Web Development", items: ["HTML", "CSS", "Tailwind CSS", "Laravel", "React.js", "Next.js", "FastAPI", "Streamlit"] },
  { title: "Mobile Development", items: ["Android Studio", "Android SDK", "MVVM", "Room Database", "Firebase"] },
  { title: "AI & Computer Vision", items: ["YOLOv8", "OpenCV", "InsightFace", "ONNX Runtime"] },
  { title: "Database & Networking", items: ["MySQL", "SQLite", "Firebase Realtime Database", "Cloud Firestore", "MQTT", "ESP-NOW", "VLAN", "Firewall", "VPN"] },
  { title: "Tools", items: ["Git", "GitHub", "Cisco Packet Tracer", "Arduino IDE", "Trello", "Figma", "Draw.io", "Notion"] },
];

const experiences = [
  { date: "2026 – Present", title: "Expert Staff", place: "BEMP Sistem dan Teknologi Informasi", detail: "Mendampingi pengurus baru, meninjau program kerja, dan memberi masukan untuk Departemen Akademik dan Prestasi." },
  { date: "2024 – Present", title: "Academic Team Member", place: "Program Studi Sistem dan Teknologi Informasi", detail: "Mendukung pengelolaan data akademik mahasiswa, pembagian PJ mata kuliah, dan koordinasi kelas." },
  { date: "2026", title: "Academic Completion Team", place: "Program Studi Sistem dan Teknologi Informasi", detail: "Membantu pemetaan alur administrasi Seminar Proposal dan Skripsi serta penyusunan panduan prosedur." },
  { date: "2025", title: "Facilitator — Group 23", place: "PKMP B-RTE", detail: "Menjadi penghubung antara peserta dan panitia serta mengoordinasikan kelompok beranggotakan 14 peserta." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero section-pad">
        <span className="eyebrow">A LITTLE CONTEXT / ABOUT</span>
        <h1>More than<br /><span>what I build.</span></h1>
        <p className="page-hero-lead">
          A curious student, a systems thinker, and someone who enjoys making ideas work in the real world.
        </p>
        <ParallaxSticker className="about-sticker sticker sticker-pink" speed={28} rotate={-7}>
          NOT JUST<br />A SCREEN<br />PERSON ✳
        </ParallaxSticker>
      </section>

      <section className="about-story section-pad">
        <Reveal className="about-story-label">
          <span className="eyebrow">01 / THE SHORT STORY</span>
          <span className="tiny-handwrite">hello there!</span>
        </Reveal>

        <Reveal className="about-story-copy">
          <h2>
            I&apos;m Fiqla — an Information Systems and Technology student who likes connecting the dots.
          </h2>

          <p>
            I study at Universitas Negeri Jakarta, where I explore how technology, people, and processes work together.
            Through academic projects and collaborations, I have worked on web applications, Android development,
            AI and computer vision integration, IoT prototypes, and networking research.
          </p>

          <p>
            I enjoy starting from the problem: understanding what users need, mapping workflows, documenting product
            requirements, and thinking through how each component should communicate. I use AI-assisted coding tools
            as part of my development process, while staying responsible for understanding, reviewing, debugging,
            integrating, and validating the result.
          </p>

          <p>
            Outside development, I am involved in academic organizations, research publications, and community
            training. Those experiences have shaped how I communicate, coordinate, and work with different people.
          </p>

          <div className="about-photo-strip" aria-label="Temporary photo gallery">
            <figure className="about-photo-card about-photo-card-portrait">
              <div className="about-photo-frame">
                <Image
                  src="/images/profile/profile-placeholder.jpg"
                  alt="Temporary portrait placeholder. Replace with Fiqla's own photo."
                  fill
                  sizes="(max-width: 680px) 45vw, 220px"
                />
                <span className="about-photo-label">REPLACE WITH YOUR PHOTO</span>
              </div>
              <figcaption>the person behind the projects</figcaption>
            </figure>

            <figure className="about-photo-card">
              <div className="about-photo-frame">
                <Image
                  src="/images/profile/planning-notes.jpg"
                  alt="Temporary workspace and planning photo."
                  fill
                  sizes="(max-width: 680px) 45vw, 220px"
                />
              </div>
              <figcaption>notes, ideas &amp; iterations</figcaption>
            </figure>

            <figure className="about-photo-card about-photo-card-team">
              <div className="about-photo-frame">
                <Image
                  src="/images/profile/team-collaboration.jpg"
                  alt="Temporary team collaboration photo."
                  fill
                  sizes="(max-width: 680px) 45vw, 220px"
                />
              </div>
              <figcaption>building things together</figcaption>
            </figure>
          </div>

          <p className="about-photo-disclaimer">
            Temporary photos are used for layout preview only. Replace them with your own approved photos before publishing.
          </p>

          <Link href="/case-study" className="text-link">
            See how I put it into practice <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <div className="about-scribble">curiosity<br />is a tool ↗</div>
      </section>

      <section className="education-section section-pad paper-grid">
        <Reveal>
          <SectionHeading eyebrow="02 / EDUCATION" title="Where I&apos;m learning." />
        </Reveal>
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={26} /></div>
          <div>
            <span className="education-date">2024 — PRESENT</span>
            <h3>Universitas Negeri Jakarta</h3>
            <p>S1 Sistem dan Teknologi Informasi</p>
            <span className="education-gpa">GPA / IPK 3.91</span>
          </div>
          <span className="education-tape" />
        </div>
      </section>

      <section className="skills-section section-pad">
        <div className="section-topline">
          <SectionHeading
            eyebrow="03 / MY TOOLBOX"
            title="Tools I work with."
            note="A practical toolbox built through projects, coursework, and experimentation."
          />
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05} className="skill-card">
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-pills">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="skills-footnote">
          Skill list reflects tools and technologies used in projects. Level of experience varies by tool and implementation.
        </p>
      </section>

      <section className="experience-section section-pad paper-grid">
        <Reveal>
          <SectionHeading
            eyebrow="04 / THINGS I&apos;VE BEEN PART OF"
            title="A little beyond the screen."
            note="Experiences that shaped the way I collaborate, coordinate, and share knowledge."
          />
        </Reveal>
        <div className="timeline">
          {experiences.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} className="timeline-item">
              <span className="timeline-date">{item.date}</span>
              <div>
                <h3>{item.title}</h3>
                <strong>{item.place}</strong>
                <p>{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="working-style section-pad">
        <div className="working-intro">
          <span className="eyebrow">05 / HOW I APPROACH WORK</span>
          <h2>Understand first.<br /><span>Build with purpose.</span></h2>
        </div>
        <div className="working-values">
          <div><Target size={20} /><strong>Start with the problem</strong><p>Understand the user, context, and requirements before jumping into implementation.</p></div>
          <div><Network size={20} /><strong>Think in systems</strong><p>Pay attention to workflows, data, interfaces, and how components interact.</p></div>
          <div><Lightbulb size={20} /><strong>Keep learning</strong><p>Explore tools, review outcomes, and improve through iteration and collaboration.</p></div>
        </div>
      </section>

      <CtaStrip />
    </>
  );
}