"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import style from "./types.module.css";

export type HouseType = {
    id: string;
    name: string;
    tagline: string;
    text: string;
    image: StaticImageData;
    specs: { label: string; value: number; suffix?: string }[];
};

export default function TypesShowcase({ types }: { types: HouseType[] }) {
    const [active, setActive] = useState(types[0].id);

    return (
        <ul className={style.panels}>
            {types.map((item) => {
                const open = item.id === active;
                return (
                    <li
                        key={item.id}
                        className={`${style.panel} ${open ? style.open : ""}`}
                        onMouseEnter={() => setActive(item.id)}
                    >
                        <Image
                            src={item.image}
                            alt={`Tampilan rumah ${item.name} Nolira`}
                            fill
                            sizes="(max-width: 768px) 100vw, 800px"
                            className={style.photo}
                        />

                        <button
                            type="button"
                            className={style.select}
                            aria-expanded={open}
                            onClick={() => setActive(item.id)}
                        >
                            {item.name}
                        </button>

                        <div className={style.details}>
                            <h3>{item.tagline}</h3>
                            <p>{item.text}</p>
                            <dl className={style.specs}>
                                {item.specs.map((spec) => (
                                    <div key={spec.label}>
                                        <dt>{spec.label}</dt>
                                        <dd>{spec.value}{spec.suffix}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}