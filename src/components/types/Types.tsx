import Image from "next/image";
import style from "./types.module.css";
import TypesAnimation from "./TypesAnimation";

import type1 from "@/assets/images/type1.png";
import type2 from "@/assets/images/type2.png";
import type3 from "@/assets/images/type3.png";

// Data contoh, ganti dengan data asli
const types = [
    {
        id: "a",
        name: "Tipe A",
        tagline: "Untuk memulai cerita",
        text: "Hunian ringkas yang nyaman untuk pasangan muda atau keluarga kecil.",
        image: type1,
        specs: [
            { label: "Kamar Tidur", value: 2 },
            { label: "Kamar Mandi", value: 1 },
            { label: "Luas Bangunan", value: 36, suffix: " m²" },
            { label: "Luas Tanah", value: 72, suffix: " m²" },
        ],
    },
    {
        id: "b",
        name: "Tipe B",
        tagline: "Untuk keluarga yang bertumbuh",
        text: "Ruang lebih lega untuk berkumpul, bermain, dan menyiapkan masa depan bersama.",
        image: type2,
        specs: [
            { label: "Kamar Tidur", value: 3 },
            { label: "Kamar Mandi", value: 2 },
            { label: "Luas Bangunan", value: 45, suffix: " m²" },
            { label: "Luas Tanah", value: 84, suffix: " m²" },
        ],
    },
    {
        id: "c",
        name: "Tipe C",
        tagline: "Untuk ruang yang lebih luas",
        text: "Pilihan terluas untuk keluarga besar yang menginginkan kenyamanan tanpa batas.",
        image: type3,
        specs: [
            { label: "Kamar Tidur", value: 4 },
            { label: "Kamar Mandi", value: 3 },
            { label: "Luas Bangunan", value: 60, suffix: " m²" },
            { label: "Luas Tanah", value: 105, suffix: " m²" },
        ],
    },
];

export default function Types() {
    return (
        <section className={style.section} id="tipe-rumah">
            <TypesAnimation>
                <div className={style.heading} data-heading>
                    <h2>Setiap Keluarga Punya Cerita Berbeda</h2>
                    <p>
                        Oleh karena itu Nolira menghadirkan pilihan tempat tinggal yang dapat mengikuti sesuai kebutuhanmu.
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
                                        Lihat {item.name}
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