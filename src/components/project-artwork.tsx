import Image from "next/image";

type ProjectArtworkProps = { slug: string; title: string; className?: string };

export function ProjectArtwork({ slug, title, className = "" }: ProjectArtworkProps) {
  return (
    <div className={`project-artwork ${className}`}>
      <Image
        src={`/images/projects/${slug}.svg`}
        alt={`Ilustrasi antarmuka untuk proyek ${title}`}
        width={920}
        height={620}
        className="artwork-image"
        unoptimized
      />
      <span className="artwork-caption">PROJECT SNAPSHOT / CONCEPT VISUAL</span>
    </div>
  );
}
