import Image from "next/image";
import style from "./hero.module.css";
import HeroAnimation from "./HeroAnimation";

import type1 from "@/assets/images/type-a.jpg";
import type2 from "@/assets/images/type-b.jpg";
import type3 from "@/assets/images/type-c.jpg";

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
                    Lorem ipsum dolor sit amet
                </h1>
                <p className={style.reveal} data-in>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <div className={`${style.cta} ${style.reveal}`} data-in>
                    <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        name="whatsapp"
                        aria-label="Nomor WhatsApp"
                        placeholder="Lorem ipsum"
                    />
                    <button type="button">Lorem ipsum</button>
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