"use client";

import { useState } from "react";
import Image from "next/image";
import style from "./value.module.css";
import Hangat from "../../assets/images/gate.png";

type Point = { title: string; text: string };

export default function ValuePoints({ points }: { points: Point[] }) {
    const [active, setActive] = useState(0);

    return (
        <>
            <div className={style.image} data-image>
                <Image
                    src={Hangat}
                    alt="Kehangatan keluarga di perumahan Nolira"
                    width={1920}
                    height={1080}
                />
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
                            {i === active && (
                                <span
                                    className={style.progress}
                                    onAnimationEnd={() => setActive((i + 1) % points.length)}
                                />
                            )}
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