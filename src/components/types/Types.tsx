import Image from "next/image";
import style from "./types.module.css";
import TypesAnimation from "./TypesAnimation";

import type1 from "@/assets/images/type-a.jpg";
import type2 from "@/assets/images/type-b.jpg";
import type3 from "@/assets/images/type-c.jpg";

// Data contoh, ganti dengan data asli
const types = [
    {
        id: "a",
        name: "Lorem ipsum",
        tagline: "Lorem ipsum dolor sit amet",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: type1,
        specs: [
            { label: "Lorem ipsum", value: 2 },
            { label: "Dolor sit amet", value: 1 },
            { label: "Consectetur", value: 36, suffix: " m²" },
            { label: "Adipiscing elit", value: 72, suffix: " m²" },
        ],
    },
    {
        id: "b",
        name: "Lorem ipsum",
        tagline: "Consectetur adipiscing elit",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: type2,
        specs: [
            { label: "Lorem ipsum", value: 3 },
            { label: "Dolor sit amet", value: 2 },
            { label: "Consectetur", value: 45, suffix: " m²" },
            { label: "Adipiscing elit", value: 84, suffix: " m²" },
        ],
    },
    {
        id: "c",
        name: "Lorem ipsum",
        tagline: "Sed do eiusmod tempor",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        image: type3,
        specs: [
            { label: "Lorem ipsum", value: 4 },
            { label: "Dolor sit amet", value: 3 },
            { label: "Consectetur", value: 60, suffix: " m²" },
            { label: "Adipiscing elit", value: 105, suffix: " m²" },
        ],
    },
];

export default function Types() {
    return (
        <section className={style.section} id="tipe-rumah">
            <TypesAnimation>
                <div className={style.heading} data-heading>
                    <h2>Lorem ipsum dolor sit amet</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>

                <ul className={style.cards} data-cards>
                    {types.map((item) => (
                        <li key={item.id} data-card>
                            <article className={style.card}>
                                <div className={style.media} data-media>
                                    <div className={style.zoom} data-zoom>
                                        <Image
                                            src={item.image}
                                            alt={`Tampilan rumah ${item.name} Nolira`}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                                            className={style.photo}
                                        />
                                    </div>
                                    <span className={style.badge} data-badge>
                                        {item.name}
                                    </span>
                                </div>

                                <div className={style.body}>
                                    <div className={style.title} data-text>
                                        <h3>{item.tagline}</h3>
                                        <p>{item.text}</p>
                                    </div>

                                    <dl className={style.specs} data-specs>
                                        {item.specs.map((spec) => (
                                            <div key={spec.label} data-spec>
                                                <dt>{spec.label}</dt>
                                                <dd>
                                                    <span data-count={spec.value}>{spec.value}</span>
                                                    {spec.suffix}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>

                                    <button type="button" className={style.button} data-button>
                                        Lorem ipsum
                                    </button>
                                </div>
                            </article>
                        </li>
                    ))}
                </ul>
            </TypesAnimation>
        </section>
    );
}