import Image from "next/image";

type Card = { caption: string; src?: string; big?: string };

export function HeroArt({ cards }: { cards: Card[] }) {
  return (
    <div className="hero-art" aria-hidden="true">
      {cards.map((card) => (
        <figure key={card.caption} className="hero-art-card">
          <div className="hero-art-media">
            {card.src ? <Image src={card.src} alt="" fill sizes="300px" /> : <strong>{card.big}</strong>}
          </div>
          <figcaption>{card.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
