import LocationAnimation from "./LocationAnimation";
import LocationMap from "./LocationMap";
import styles from "./Location.module.css";

const TITLE = "Suasana untuk Menikmati Hari";

export default function Location() {
  return (
    <section id="lokasi" className={styles.section} aria-labelledby="lokasi-title">
      <LocationAnimation>
        <header className={styles.header} data-header>
          <h2 id="lokasi-title" className={styles.title}>
            {TITLE.split(" ").map((word, i) => (
              <span key={i}>
                <span className={styles.wordMask}>
                  <span className={styles.word} data-word>
                    {word}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h2>
          <p className={styles.lead} data-lead>
            Berlokasi di Kudu, Baki, Sukoharjo, Nolira memiliki akses menuju
            berbagai fasilitas yang mendukung kebutuhan dan aktivitas
            sehari-hari.
          </p>
        </header>
        <LocationMap />
      </LocationAnimation>
    </section>
  );
}