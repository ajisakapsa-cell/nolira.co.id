"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import logo from "@/assets/images/PRIMARY LOGO PUTIH.png";
import style from "./Loader.module.css";

gsap.registerPlugin(useGSAP);

export default function Loader() {
    const root = useRef<HTMLDivElement>(null);
    const [done, setDone] = useState(false);

    useGSAP(
        () => {
            const html = document.documentElement;
            html.style.overflow = "hidden";

            const finish = () => {
                html.style.overflow = "";
                setDone(true);
            };

            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            if (reduce) {
                gsap.to(root.current, { autoAlpha: 0, delay: 0.6, duration: 0.3, onComplete: finish });
            } else {
                gsap.timeline({ onComplete: finish })
                    .fromTo(
                        "[data-logo]",
                        { clipPath: "inset(0 100% 0 0)", y: 16 },
                        { clipPath: "inset(0 0% 0 0)", y: 0, duration: 1.1, ease: "power3.inOut" }
                    )
                    .fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power2.inOut" }, "-=0.3")
                    .to("[data-center]", { autoAlpha: 0, y: -20, duration: 0.4, ease: "power2.in" }, "+=0.2")
                    // pintu membuka
                    .to("[data-left]", { xPercent: -100, duration: 1, ease: "expo.inOut" })
                    .to("[data-right]", { xPercent: 100, duration: 1, ease: "expo.inOut" }, "<");
            }

            return () => {
                html.style.overflow = "";
            };
        },
        { scope: root }
    );

    if (done) return null;

    return (
        <div ref={root} className={style.loader} aria-hidden="true">
            <div className={style.left} data-left />
            <div className={style.right} data-right />
            <div className={style.center} data-center>
                <Image src={logo} alt="" priority className={style.logo} data-logo />
                <span className={style.bar} data-bar />
            </div>
        </div>
    );
}