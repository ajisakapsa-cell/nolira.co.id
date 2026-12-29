import FaqList from "./FaqList";
import styles from "./faq.module.css";

// Draf jawaban: sesuaikan dengan data resmi sebelum tayang.
const items = [
  {
    q: "Di mana lokasi Nolira?",
    a: "Nolira berada di kawasan yang dekat dengan Solo Baru, dengan akses ke rumah sakit, pusat belanja, dan sekolah di sekitarnya.",
  },
  {
    q: "Tipe rumah apa saja yang tersedia?",
    a: "Tersedia tiga pilihan, yaitu Tipe A, Tipe B, dan Tipe C, yang bisa disesuaikan dengan kebutuhan keluarga Anda.",
  },
  {
    q: "Metode pembayaran apa yang bisa dipilih?",
    a: "Tim kami akan menjelaskan pilihan pembayaran yang tersedia beserta syaratnya saat Anda berkonsultasi.",
  },
  {
    q: "Apakah saya bisa survei lokasi?",
    a: "Silakan hubungi tim kami untuk mengatur jadwal kunjungan ke lokasi.",
  },
  {
    q: "Bagaimana cara memesan unit?",
    a: "Hubungi tim kami, pilih tipe rumah yang diminati, lalu kami pandu langkah pemesanannya.",
  },
];

export default function Faq() {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className={styles.panel}>
        <div className={styles.inner}>
          <h2 id="faq-title" className={styles.title}>
            Pertanyaan yang Sering Diajukan
          </h2>
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}
