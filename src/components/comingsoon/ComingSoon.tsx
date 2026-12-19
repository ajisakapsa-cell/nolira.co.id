import Image from "next/image";
import logo from "@/assets/images/PRIMARY LOGO HITAM.png";
import Countdown from "./Countdown";
import styles from "./comingsoon.module.css";

// Ubah tanggal peluncuran di sini (format ISO)
const LAUNCH_DATE = "2027-02-01T09:00:00+07:00";

export default function ComingSoon() {
  return (
    <main className={styles.page}>
      <Image
        src={logo}
        alt="Nolira"
        className={styles.logo}
        priority
        placeholder="blur"
      />
      <Countdown target={LAUNCH_DATE} />
    </main>
  );
}