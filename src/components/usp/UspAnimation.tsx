"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DIM = 0.3; // kecerahan baris yang tidak sedang difokuskan
const PARALLAX = 20; // kekuatan parallax (persen per depth), naikkan untuk efek lebih kuat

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

            mm.add(
                {
                    motion: "(prefers-reduced-motion: no-preference)",
                    wide: "(min-width: 769px)",
                },
                (ctx) => {
                    const { motion, wide } = ctx.conditions as {
                        motion: boolean;
                        wide: boolean;
                    };

                    // Dilewati bagi pengguna yang mengaktifkan "reduce motion"
                    if (!motion) return;

                    // Parallax dibuat lebih halus di HP
                    const power = wide ? 1 : 0.5;

                    // Heading dan deskripsi muncul saat masuk layar
                    const headWrap = root.current?.querySelector("[data-headwrap]");
                    if (headWrap) {
                        gsap.fromTo(
                            "[data-head]",
                            { y: 40, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 1,
                                ease: "power3.out",
                                stagger: 0.15,
                                scrollTrigger: {
                                    trigger: headWrap,
                                    start: "top 85%",
                                    once: true,
                                },
                            }
                        );
                    }

                    const rows = gsap.utils.toArray<HTMLElement>("[data-row]");

                    rows.forEach((row) => {
                        const line = row.querySelector("[data-line]");
                        const parts = row.querySelectorAll<HTMLElement>("[data-part]");

                        // Garis tergambar dari kiri, lalu teks naik berurutan
                        gsap
                            .timeline({
                                scrollTrigger: {
                                    trigger: row,
                                    start: "top 85%",
                                    once: true,
                                },
                            })
                            .fromTo(
                                line,
                                { scaleX: 0 },
                                { scaleX: 1, duration: 1.2, ease: "power3.inOut" }
                            )
                            .fromTo(
                                parts,
                                { y: 40, opacity: 0 },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 0.9,
                                    ease: "power3.out",
                                    stagger: 0.12,
                                },
                                "-=0.9"
                            );

                        // Parallax: tiap elemen bergerak dengan kecepatan berbeda mengikuti scroll
                        parts.forEach((el) => {
                            const depth = Number(el.dataset.depth ?? 1);
                            const shift = depth * PARALLAX * power;

                            gsap.fromTo(
                                el,
                                { yPercent: shift },
                                {
                                    yPercent: -shift,
                                    ease: "none",
                                    scrollTrigger: {
                                        trigger: row,
                                        start: "top bottom",
                                        end: "bottom top",
                                        scrub: true,
                                    },
                                }
                            );
                        });

                        // Fokus: baris yang berada di tengah layar terang, sisanya redup
                        gsap.set(row, { opacity: DIM });
                        ScrollTrigger.create({
                            trigger: row,
                            start: "top 60%",
                            end: "bottom 40%",
                            onToggle: (self) => {
                                gsap.to(row, {
                                    opacity: self.isActive ? 1 : DIM,
                                    duration: 0.4,
                                    overwrite: "auto",
                                });
                            },
                        });
                    });
                }
            );
        },
        { scope: root }
    );

    return (
        <section ref={root} className={className}>
            {children}
        </section>
    );
}