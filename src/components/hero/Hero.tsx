import Image from "next/image";
import style from "./hero.module.css";
import HeroAnimation from "./HeroAnimation";

import type1 from "@/assets/images/type1.png";
import type2 from "@/assets/images/type2.png";
import type3 from "@/assets/images/type3.png";

const slides = [type1, type2, type3];

export default function Hero() {
    return (
        <HeroAnimation className={style.hero}>
            <div className={style.slider} aria-hidden="true" data-parallax>
                {slides.map((src, i) => (
                    <div className={style.slide} key={i} data-slide>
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

            <div className={style.overlay} />

            <div className={style.content} data-content>
                <h1 className={style.reveal} data-in>
                    Satu Tempat untuk Setiap Momen
                </h1>
                <p className={style.reveal} data-in>
                    Setelah menjalani berbagai aktivitas, rumah menjadi tempat untuk menikmati kehidupan dengan cara yang lebih baik.
                </p>
                <div className={`${style.cta} ${style.reveal}`} data-in>
                    <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        name="whatsapp"
                        aria-label="Nomor WhatsApp"
                        placeholder="Nomor WhatsApp kamu"
                    />
                    <button type="button">Mulai Rasakan</button>
                </div>
                <div className={`${style.indicators} ${style.reveal}`} data-in aria-hidden="true">
                    {slides.map((_, i) => (
                        <span className={style.indicator} key={i}>
                            <span className={style.bar} data-bar />
                        </span>
                    ))}
                </div>
            </div>
        </HeroAnimation>
    );
}