import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found section-pad paper-grid">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>Oops, this<br /><span>page wandered off.</span></h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <Link href="/" className="button button-dark"><ArrowLeft size={16} /> Back home</Link>
    </section>
  );
}
