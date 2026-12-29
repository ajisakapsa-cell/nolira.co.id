"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FloatingWhatsApp.module.css";

// Ganti dengan nomor WhatsApp Nolira: format 62..., tanpa "+", spasi, atau "0" di depan
const PHONE = "6281234567890";

const TOPICS = [
  { label: "Tanya tipe rumah", message: "Halo Nolira, saya ingin tahu pilihan tipe rumah A, B, dan C." },
  { label: "Minta daftar harga", message: "Halo Nolira, boleh minta daftar harga dan cara pembayarannya?" },
  { label: "Jadwalkan survei lokasi", message: "Halo Nolira, saya ingin menjadwalkan survei lokasi." },
];

const waLink = (text: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z" />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`${styles.root} ${open ? styles.open : ""}`}>
      <div id="wa-panel" className={styles.panel} role="dialog" aria-label="Chat WhatsApp Nolira">
        <div className={styles.header}>
          <strong>Nolira</strong>
          <span>Mau ngobrol soal rumah impian?</span>
        </div>
        <div className={styles.body}>
          <p className={styles.bubble}>Halo! Pilih topik di bawah, pesannya sudah kami siapkan.</p>
          {TOPICS.map((t) => (
            <a
              key={t.label}
              className={styles.topic}
              href={waLink(t.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {t.label}
            </a>
          ))}
        </div>
      </div>

      <span className={styles.hint} aria-hidden="true">Chat kami</span>

      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="wa-panel"
        aria-label={open ? "Tutup chat WhatsApp" : "Buka chat WhatsApp"}
      >
        <span className={styles.iconWa}><WhatsAppIcon /></span>
        <span className={styles.iconClose} />
      </button>
    </div>
  );
}