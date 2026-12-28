import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaStrip() {
  return (
    <section className="cta-strip">
      <div className="cta-sticker sticker sticker-yellow">GOT AN IDEA? ✳</div>
      <div>
        <span className="eyebrow">LET&apos;S MAKE SOMETHING USEFUL</span>
        <h2>Have a project<br />in mind?</h2>
      </div>
      <Link href="/contact" className="button button-dark">Let&apos;s talk <ArrowUpRight size={16} /></Link>
    </section>
  );
}
