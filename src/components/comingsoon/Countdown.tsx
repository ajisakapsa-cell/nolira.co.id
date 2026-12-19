"use client";

import { useEffect, useState } from "react";
import styles from "./comingsoon.module.css";

type Props = {
  /** Format ISO, contoh: "2027-02-01T09:00:00+07:00" */
  target: string;
};

type Left = { days: number; hours: number; minutes: number; seconds: number };

function getLeft(target: string): Left {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ target }: Props) {
  // null saat render pertama supaya server dan client sama
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    setLeft(getLeft(target));
    const id = setInterval(() => setLeft(getLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items: [string, string][] = [
    ["Hari", left ? pad(left.days) : "--"],
    ["Jam", left ? pad(left.hours) : "--"],
    ["Menit", left ? pad(left.minutes) : "--"],
    ["Detik", left ? pad(left.seconds) : "--"],
  ];

  return (
    <dl className={styles.countdown} aria-label="Hitung mundur peluncuran">
      {items.map(([label, value]) => (
        <div key={label} className={styles.countItem}>
          <dd className={styles.countValue}>{value}</dd>
          <dt className={styles.countLabel}>{label}</dt>
        </div>
      ))}
    </dl>
  );
}