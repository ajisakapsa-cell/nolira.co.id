"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import style from "./value.module.css";
import kehangatan from "../../assets/images/kehangatan.jpeg";
import ketenangan from "../../assets/images/ketenangan.jpeg";
import kenyamanan from "../../assets/images/kenyamanan.jpeg";
import keseimbangan from "../../assets/images/keseimbangan.jpeg";

type Point = { title: string; text: string };

const DURATION = 4000; // lama tiap foto (milidetik)

// Urutannya harus sama dengan urutan points di Value.tsx
const images = [kehangatan, ketenangan, kenyamanan, keseimbangan];

export default function ValuePoints({ points }: { points: Point[] }) {
    const [active, setActive] = useState(0);

    // Pindah otomatis; timer diulang setiap kali poin aktif berubah
    useEffect(() => {
        const timer = setTimeout(
            () => setActive((active + 1) % points.length),
            DURATION
        );
        return () => clearTimeout(timer);
    }, [active, points.length]);

    return (
        <>
            <div className={style.image} data-image>
                {images.map((image, i) => (
                    <Image
                        key={points[i].title}
                        src={image}
                        alt={i === active ? `${points[i].title} di Nolira` : ""}
                        fill
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        style={{
                            opacity: i === active ? 1 : 0,
                            transition: "opacity 0.8s ease",
                        }}
                    />
                ))}
                {/* key membuat animasi masuk diputar ulang */}
                <div key={active} className={style.caption} aria-hidden="true">
                    {points[active].title}
                </div>
            </div>

            <ul className={style.point} data-points>
                {points.map((item, i) => (
                    <li key={item.title} className={style.item} data-item>
                        <button
                            type="button"
                            className={`${style.card} ${i === active ? style.active : ""}`}
                            aria-pressed={i === active}
                            onClick={() => setActive(i)}
                            onMouseEnter={() => setActive(i)}
                        >
                            {i === active && <span className={style.progress} />}
                            <span className={style.number}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className={style.title}>{item.title}</span>
                            <span className={style.text}>{item.text}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}