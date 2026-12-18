import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import style from "./footer.module.css";
import FooterAnimation from "./FooterAnimation";
import logoHitam from "@/assets/images/PRIMARY LOGO HITAM.png";

// Ganti dengan nomor WhatsApp tim (format internasional tanpa + atau spasi)
const WHATSAPP_URL = "https://wa.me/6281234567890";

// Teks sementara (lorem ipsum), ganti nanti sesuai konten asli
const marquee = [
    "Lorem ipsum dolor",
    "Sit amet consectetur",
    "Adipiscing elit sed",
];

// Semua href masih "#", ganti dengan halaman yang sebenarnya
const columns = [
    {
        title: "Lorem",
        links: ["Lorem ipsum", "Dolor sit amet", "Consectetur", "Adipiscing elit"],
    },
    {
        title: "Ipsum",
        links: ["Sed do eiusmod", "Tempor incididunt", "Ut labore", "Dolore magna"],
    },
    {
        title: "Dolor",
        links: ["Ut enim ad minim", "Quis nostrud", "Exercitation", "Ullamco laboris"],
    },
    {
        title: "Sit amet",
        links: ["Duis aute irure", "Reprehenderit", "In voluptate"],
    },
    {
        title: "Consectetur",
        links: [
            "Excepteur sint",
            "Occaecat cupidatat",
            "Non proident",
            "Sunt in culpa",
            "Officia deserunt",
        ],
    },
];

function Star({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12 2C12.8 8 16 11.2 22 12C16 12.8 12.8 16 12 22C11.2 16 8 12.8 2 12C8 11.2 11.2 8 12 2Z" />
        </svg>
    );
}

export default async function Footer() {
    "use cache";
    cacheLife("days");

    return (
        <FooterAnimation className={style.footer}>
            <div className={style.inner}>
                {/* ===== Marquee ===== */}
                <div className={style.marquee} aria-hidden="true">
                    <div className={style.track} data-track>
                        {/* Dua grup identik supaya putarannya mulus; isi tiap grup digandakan agar tidak ada celah */}
                        {[0, 1].map((group) => (
                            <div className={style.group} key={group}>
                                {[0, 1].map((rep) =>
                                    marquee.map((text) => (
                                        <span className={style.item} key={`${rep}-${text}`}>
                                            {text}
                                            <Star className={style.star} />
                                        </span>
                                    ))
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* ===== Logo, deskripsi, CTA ===== */}
                <div className={style.intro}>
                    <div className={style.about}>
                        <Link href="/" className={style.brand} aria-label="Nolira.id, ke beranda">
                            <Image src={logoHitam} alt="Logo Nolira.id" className={style.logo} />
                        </Link>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                            eiusmod tempor incididunt ut labore.
                        </p>
                    </div>

                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={style.cta}
                    >
                        Lorem ipsum
                    </a>
                </div>

                {/* ===== Kolom tautan ===== */}
                <div className={style.columns} data-cols>
                    {columns.map((col) => (
                        <nav className={style.col} key={col.title} aria-label={col.title} data-col>
                            <h3>{col.title}</h3>
                            <ul>
                                {col.links.map((label) => (
                                    <li key={label}>
                                        <a href="#">{label}</a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                {/* ===== Bar bawah ===== */}
                <div className={style.bottom}>
                    <p className={style.copy}>
                        <Star className={style.copyStar} />
                        Lorem ipsum dolor sit amet.
                    </p>

                    <ul className={style.socials}>
                        <li>
                            {/* Ganti href dengan akun sosial yang sebenarnya */}
                            <a href="#" aria-label="Instagram">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="2" y="2" width="20" height="20" rx="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="Facebook">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="YouTube">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                                    <path d="m10 15 5-3-5-3z" />
                                </svg>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </FooterAnimation>
    );
}