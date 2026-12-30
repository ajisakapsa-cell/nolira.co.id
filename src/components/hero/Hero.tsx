import Image from "next/image";
import typeA from "@/assets/images/type-a.jpg";
import typeB from "@/assets/images/type-b.jpg";
import typeC from "@/assets/images/type-c.jpg";
import styles from "./hero.module.css";
import HeroAnimation from "./HeroAnimation";

const slides = [
  { name: "Tipe A", bed: 4, bath: 3, art: 1, image: typeA },
  { name: "Tipe B", bed: 3, bath: 3, art: 1, image: typeB },
  { name: "Tipe C", bed: 3, bath: 3, art: 1, image: typeC },
];

const features = [
  {
    title: "Managed Living",
    desc: "Kawasan dikelola dengan baik",
    position: styles.cardTwo,
    tint: "M32 6l22 8v16c0 14-10 23-22 28C20 53 10 44 10 30V14z",
    line: "M32 6l22 8v16c0 14-10 23-22 28C20 53 10 44 10 30V14zM22 31l7 7 14-14",
  },
  {
    title: "Underground Cable",
    desc: "Kabel tertata di bawah tanah",
    position: styles.cardThree,
    tint: "M6 28h52v30H6z",
    line: "M6 28h52M22 28V16l10-8 10 8v12M32 28v10c0 8-8 8-14 8H6M32 38c0 8 8 8 14 8h12",
  },
];

function Icon({ tint, line }: { tint: string; line: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path className={styles.tint} d={tint} />
      <path d={line} />
    </svg>
  );
}

export default function Hero() {
  return (
    <div id="hero">
      <HeroAnimation className={styles.hero}>
      <div className={styles.copy}>
        <h1 data-in className={styles.title}>Thoughtful Living</h1>
        <p data-in className={styles.lead}>
          Tempat di mana kenyamanan, kehangatan, dan ketenangan menjadi bagian dari keseharian keluarga anda.
        </p>
      </div>

      <div className={styles.visual}>
        <div className={styles.photo} data-photo>
          {slides.map((slide, i) => (
            <div className={styles.slide} data-slide key={slide.name}>
              <Image
                src={slide.image}
                alt={`Rumah Nolira ${slide.name}`}
                fill
                priority={i === 0}
                sizes="(max-width: 768px) 100vw, 1024px"
              />
            </div>
          ))}
        </div>

        <ul className={styles.cards}>
          {/* Kartu yang isinya mengikuti gambar */}
          <li data-card className={`${styles.card} ${styles.cardOne}`}>
            <Icon
              tint="M8 34h48v12H8z"
              line="M8 14v38M8 34h48v18M8 46h48M14 34v-8h14v8M32 34v-8h18v8"
            />
            <div className={styles.infos}>
              {slides.map((slide) => (
                <div className={styles.info} data-info key={slide.name}>
                  <strong>{slide.bed} Kamar Tidur</strong>
                  <span>{slide.bath} Kamar Mandi, {slide.art} Kamar ART</span>
                </div>
              ))}
            </div>
          </li>

          {/* Kartu tetap */}
          {features.map((feature) => (
            <li data-card key={feature.title} className={`${styles.card} ${feature.position}`}>
              <Icon tint={feature.tint} line={feature.line} />
              <div>
                <strong>{feature.title}</strong>
                <span>{feature.desc}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </HeroAnimation>
    </div>
  );
}