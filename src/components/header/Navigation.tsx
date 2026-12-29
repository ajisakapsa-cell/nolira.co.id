"use client";

import { useEffect, useState } from "react";
import style from "./navigation.module.css";
import Link from "next/link";
import Image from "next/image";
import logoPutih from "@/assets/images/PRIMARY LOGO PUTIH.png";
import logoHitam from "@/assets/images/PRIMARY LOGO HITAM.png";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav className={`${style.nav} ${scrolled ? style.navScrolled : ""}`}>
             <Link href="/" className={style.brand} onClick={closeMenu} aria-label="Nolira.id">
                <Image
                    src={logoPutih}
                    alt="Logo Nolira.id"
                    className={`${style.logo} ${style.logoLight}`}
                    priority
                />
                <Image
                    src={logoHitam}
                    alt=""
                    aria-hidden="true"
                    className={`${style.logo} ${style.logoDark}`}
                    priority
                />
            </Link>


            {/* Overlay: klik untuk menutup */}
            <div
                className={`${style.overlay} ${isOpen ? style.overlayActive : ""}`}
                onClick={closeMenu}
            />

            <ul className={`${style.pages} ${isOpen ? style.active : ""}`}>
                <li><Link href="/#home" onClick={closeMenu}>Home</Link></li>
                <li><Link href="/#about" onClick={closeMenu}>About</Link></li>
                <li><Link href="/#tipe-rumah" onClick={closeMenu}>Type</Link></li>
                <li><Link href="/#lokasi" onClick={closeMenu}>Location</Link></li>
            </ul>

            <button
                type="button"
                className={`${style.menu} ${isOpen ? style.menuActive : ""}`}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    );
}