"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function UspAnimation({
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

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("[data-head]", {
                    y: 40,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    stagger: 0.15,
                    scrollTrigger: { trigger: "[data-headwrap]", start: "top 85%", once: true },
                });

                const rows = gsap.utils.toArray<HTMLElement>("[data-row]");

                rows.forEach((row, i) => {
                    // Foto zoom-out pelan saat kartunya naik
                    gsap.fromTo(
                        row.querySelector("[data-photo]"),
                        { scale: 1.25 },
                        {
                            scale: 1,
                            ease: "none",
                            scrollTrigger: { trigger: row, start: "top bottom", end: "top 15%", scrub: true },
                        }
                    );

                    const next = rows[i + 1];
                    if (!next) return;

                    // Kartu lama mengecil saat kartu berikutnya naik menimpanya
                    gsap.to(row.querySelector("[data-card]"), {
                        scale: 0.94 + i * 0.02,
                        transformOrigin: "center top",
                        ease: "none",
                        scrollTrigger: {
                            trigger: next,
                            start: "top bottom",
                            end: "top 25%",
                            scrub: true,
                        },
                    });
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