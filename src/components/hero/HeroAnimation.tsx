"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PERIOD = 6; // detik tiap gambar tampil
const FADE = 1.4; // durasi crossfade

export default function HeroAnimation({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            // Dilewati bagi pengguna yang mengaktifkan "reduce motion"
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const slides = gsap.utils.toArray<HTMLElement>("[data-slide]");
                const imgs = gsap.utils.toArray<HTMLElement>("[data-slide] img");
                const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
                let current = 0;

                // Gambar zoom-out pelan selama tampil
                const zoom = (i: number) =>
                    gsap.fromTo(
                        imgs[i],
                        { scale: 1.15 },
                        { scale: 1, duration: PERIOD + FADE, ease: "none" }
                    );

                // Garis indikator terisi selama PERIOD
                const progress = (i: number) => {
                    gsap.killTweensOf(bars);
                    gsap.set(bars, { scaleX: 0 });
                    gsap.to(bars[i], { scaleX: 1, duration: PERIOD, ease: "none" });
                };

                const next = () => {
                    const from = slides[current];
                    current = (current + 1) % slides.length;
                    const to = slides[current];

                    gsap.set(from, { zIndex: 1 });
                    gsap.set(to, { zIndex: 2 });
                    gsap.fromTo(
                        to,
                        { opacity: 0 },
                        {
                            opacity: 1,
                            duration: FADE,
                            ease: "power1.inOut",
                            onComplete: () => {
                                gsap.set(from, { opacity: 0 });
                            },
                        }
                    );
                    zoom(current);
                    progress(current);
                };

                // Mulai, lalu ganti gambar setiap PERIOD detik
                zoom(0);
                progress(0);
                gsap.to({}, { duration: PERIOD, repeat: -1, onRepeat: next });

                // Animasi masuk saat halaman dibuka
                gsap.fromTo(
                    "[data-in]",
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        stagger: 0.15,
                        delay: 0.2,
                    }
                );

                // Parallax: gambar bergerak lebih lambat dari scroll
                gsap.to("[data-parallax]", {
                    yPercent: 15,
                    ease: "none",
                    scrollTrigger: {
                        trigger: root.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                });

                // Teks naik dan memudar saat hero ditinggalkan
                gsap.to("[data-content]", {
                    y: -60,
                    opacity: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: root.current,
                        start: "top top",
                        end: "60% top",
                        scrub: true,
                    },
                });
            });
        },
        { scope: root }
    );

    return (
        <section ref={root} className={className}>
            {children}
        </section>
    );
}