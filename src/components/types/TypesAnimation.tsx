"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function TypesAnimation({
    children,
}: {
    children: React.ReactNode;
}) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const el = root.current;
            if (!el) return;

            const mm = gsap.matchMedia();

            // Dilewati bagi pengguna yang mengaktifkan "reduce motion"
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const heading = el.querySelector<HTMLElement>("[data-heading]");
                const title = el.querySelector<HTMLElement>("[data-heading] h2");
                const desc = el.querySelector<HTMLElement>("[data-heading] p");
                const cards = Array.from(
                    el.querySelectorAll<HTMLElement>("[data-card]")
                );

                // 1. Judul terbuka per baris dari balik masker
                if (title && heading) {
                    SplitText.create(title, {
                        type: "lines",
                        mask: "lines",
                        autoSplit: true,
                        onSplit: (self) =>
                            gsap.from(self.lines, {
                                yPercent: 110,
                                duration: 1,
                                ease: "power4.out",
                                stagger: 0.12,
                                scrollTrigger: {
                                    trigger: heading,
                                    start: "top 80%",
                                    once: true,
                                },
                            }),
                    });
                }

                if (desc && heading) {
                    gsap.from(desc, {
                        y: 20,
                        opacity: 0,
                        duration: 0.9,
                        delay: 0.25,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: heading,
                            start: "top 80%",
                            once: true,
                        },
                    });
                }

                // 2. Urutan animasi di dalam satu kartu
                const animateCard = (card: HTMLElement, delay: number) => {
                    const q = (selector: string) =>
                        Array.from(card.querySelectorAll<HTMLElement>(selector));

                    const tl = gsap.timeline({
                        delay,
                        defaults: { ease: "power3.out" },
                    });

                    tl.to(
                        card,
                        { opacity: 1, y: 0, duration: 1, clearProps: "transform,opacity" },
                        0
                    )
                        // foto tersingkap dari atas ke bawah
                        .fromTo(
                            q("[data-media]"),
                            { clipPath: "inset(0 0 100% 0)" },
                            {
                                clipPath: "inset(0 0 0% 0)",
                                duration: 1.1,
                                ease: "power4.inOut",
                                clearProps: "clipPath",
                            },
                            0.1
                        )
                        // sambil zoom-out pelan
                        .fromTo(
                            q("[data-zoom]"),
                            { scale: 1.4 },
                            { scale: 1, duration: 1.8, ease: "power2.out" },
                            0.1
                        )
                        .from(q("[data-badge]"), { x: -20, opacity: 0, duration: 0.6 }, 0.7)
                        .from(
                            q("[data-text] > *"),
                            { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 },
                            0.6
                        )
                        // garis spesifikasi tergambar
                        .fromTo(
                            q("[data-specs]"),
                            { "--line": 0 },
                            { "--line": 1, duration: 0.9, ease: "power2.out" },
                            0.8
                        )
                        .from(
                            q("[data-spec]"),
                            { y: 16, opacity: 0, duration: 0.6, stagger: 0.06 },
                            0.9
                        )
                        .from(q("[data-button]"), { y: 16, opacity: 0, duration: 0.6 }, 1.2);

                    // angka berhitung dari 0
                    q("[data-count]").forEach((count) => {
                        tl.fromTo(
                            count,
                            { textContent: 0 },
                            {
                                textContent: Number(count.dataset.count),
                                duration: 1.4,
                                ease: "power1.out",
                                snap: { textContent: 1 },
                            },
                            0.9
                        );
                    });
                };

                // Kartu disembunyikan dulu, lalu dimunculkan saat masuk layar.
                // Batch membuat kartu yang masuk bersamaan (desktop) tampil
                // bergantian, dan kartu yang masuk sendiri (HP) tampil langsung.
                gsap.set(cards, { opacity: 0, y: 60 });

                ScrollTrigger.batch(cards, {
                    start: "top 88%",
                    once: true,
                    onEnter: (batch) => {
                        batch.forEach((card, i) =>
                            animateCard(card as HTMLElement, i * 0.15)
                        );
                    },
                });

                // 3. Parallax: foto bergeser pelan di dalam bingkainya saat scroll
                cards.forEach((card) => {
                    const zoom = card.querySelector("[data-zoom]");
                    if (!zoom) return;

                    gsap.fromTo(
                        zoom,
                        { yPercent: -8 },
                        {
                            yPercent: 8,
                            ease: "none",
                            scrollTrigger: {
                                trigger: card,
                                start: "top bottom",
                                end: "bottom top",
                                scrub: true,
                            },
                        }
                    );
                });
            });
        },
        { scope: root }
    );

    return <div ref={root}>{children}</div>;
}