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
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sed lacus ornare, ultrices purus a, volutpat nisi. Suspendisse orci magna, porttitor vitae id</p>
                <div className={style.cta}>
                    <input type="text" placeholder="No Telp Anda"/>
                    <button>Kirim</button>
                </div>
            </div>
        </section>
    );
}