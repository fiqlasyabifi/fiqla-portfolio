const tech = ["Next.js", "React", "Laravel", "Kotlin", "Python", "FastAPI", "YOLOv8", "Firebase", "ESP32", "MQTT", "MySQL", "Tailwind CSS"];

export function TechMarquee() {
  return (
    <div className="marquee" aria-label={`Tech stack: ${tech.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {[...tech, ...tech].map((name, i) => <span key={i}>{name}</span>)}
      </div>
    </div>
  );
}
