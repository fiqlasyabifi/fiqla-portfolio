type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  note?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, note, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === "center" ? "text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}
