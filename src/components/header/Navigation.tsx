"use client";

import { useState } from "react";
import style from "./navigation.module.css";
import Link from "next/link";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className={style.nav}>
            <div className={style.brand}>
                <p>Nolira.id</p>
            </div>

            {/* Overlay: klik untuk menutup */}
            <div
                className={`${style.overlay} ${isOpen ? style.overlayActive : ""}`}
                onClick={closeMenu}
            />

            <ul className={`${style.pages} ${isOpen ? style.active : ""}`}>
                <li> <Link href="/" onClick={closeMenu}>Beranda</Link></li>
                <li onClick={closeMenu}>Menu 2</li>
                <li onClick={closeMenu}>Menu 3</li>
                <li onClick={closeMenu}>Menu 4</li>
                <li><Link href="/blog" onClick={closeMenu}>Blog</Link></li>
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