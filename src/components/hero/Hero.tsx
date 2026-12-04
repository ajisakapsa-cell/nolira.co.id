import Image from "next/image";
import style from "./hero.module.css";

import type1 from "@/assets/images/type1.png";
import type2 from "@/assets/images/type2.png";
import type3 from "@/assets/images/type3.png";

// Gambar pertama diulang di akhir supaya loop-nya mulus
const slides = [type1, type2, type3, type1];

export default function Hero() {
    return (
        <section className={style.hero}>
            <div className={style.slider} aria-hidden="true">
                <div className={style.track}>
                    {slides.map((src, i) => (
                        <div className={style.slide} key={i}>
                            <Image
                                src={src}
                                alt=""
                                fill
                                sizes="100vw"
                                priority={i === 0}
                                className={style.image}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className={style.overlay} />

            <div className={style.content}>
                <h1>Tujuan Akhir Dari Aktifitas Harianmu</h1>
                <p>Tempat untuk kembali, melepas penat, dan menemukan kehangatan setelah panjangnya hari.</p>
                <div className={style.cta}>
                    <input type="text" placeholder="Nomor WhatsApp kamu"/>
                    <button>Mulai Rasakan</button>
                </div>
            </div>
        </section>
    );
}