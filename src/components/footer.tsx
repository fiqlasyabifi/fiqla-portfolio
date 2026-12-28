import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <span className="eyebrow">END OF THE PAGE, NOT THE STORY</span>
          <h2>Have a good<br /><span>one.</span></h2>
        </div>
        <div className="footer-note sticker sticker-yellow">Thanks for<br />stopping by! <span>✳</span></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Fiqla Syabifi</span>
        <span>Made with curiosity & a little bit of coffee.</span>
        <div className="footer-links">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail size={16} /></a>
          <Link href="/contact" aria-label="Contact"><ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </footer>
  );
}
