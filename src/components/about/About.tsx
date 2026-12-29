import Image from "next/image";
import foto from "@/assets/images/about.jpeg";
import AboutAnimation from "./AboutAnimation";
import styles from "./about.module.css";

const cerita =
  "Nolira hadir dengan sebuah pemikiran sederhana, yaitu menghadirkan lingkungan tempat setiap keluarga dapat tumbuh, berbagi cerita, dan menikmati kehidupan sehari-hari.";

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <AboutAnimation className={styles.grid}>
        <div className={styles.text}>
          <p className={styles.story}>
            {cerita.split(" ").map((kata, i) => (
              <span key={i} data-word>
                {kata}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className={styles.photo} data-photo>
          <Image
            src={foto}
            alt="Tampak rumah Nolira"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </AboutAnimation>
    </section>
  );
}