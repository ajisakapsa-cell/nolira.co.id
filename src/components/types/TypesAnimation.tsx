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
                const grid = el.querySelector<HTMLElement>("[data-cards]");
                const cards = Array.from(
                    el.querySelectorAll<HTMLElement>("[data-card]")
                );

                // 1. Judul terbuka per baris, diputar mundur saat scroll ke atas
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
                                    toggleActions: "play none none reverse",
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
                            toggleActions: "play none none reverse",
                        },
                    });
                }

                // 2. Satu timeline per kartu, masing-masing punya ScrollTrigger
                const columns = grid
                    ? getComputedStyle(grid).gridTemplateColumns.split(" ").length
                    : 1;

                cards.forEach((card, index) => {
                    const q = (selector: string) =>
                        Array.from(card.querySelectorAll<HTMLElement>(selector));

                    // Jeda antar kartu yang berada dalam satu baris
                    const d = (index % columns) * 0.15;

                    const tl = gsap.timeline({
                        defaults: { ease: "power3.out" },
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            // Jalan saat masuk, mundur saat scroll kembali ke atas
                            toggleActions: "play none none reverse",
                            // Versi terikat scroll: hapus toggleActions di atas,
                            // lalu aktifkan dua baris ini (dan set d = 0):
                            // end: "top 35%",
                            // scrub: 0.8,
                        },
                    });

                    tl.fromTo(
                        card,
                        { opacity: 0, y: 60 },
                        { opacity: 1, y: 0, duration: 1 },
                        d
                    )
                        // foto tersingkap dari atas ke bawah
                        .fromTo(
                            q("[data-media]"),
                            { clipPath: "inset(0 0 100% 0)" },
                            {
                                clipPath: "inset(0 0 0% 0)",
                                duration: 1.1,
                                ease: "power4.inOut",
                            },
                            d + 0.1
                        )
                        // sambil zoom-out pelan
                        .fromTo(
                            q("[data-zoom]"),
                            { scale: 1.4 },
                            { scale: 1, duration: 1.8, ease: "power2.out" },
                            d + 0.1
                        )
                        .from(
                            q("[data-badge]"),
                            { x: -20, opacity: 0, duration: 0.6 },
                            d + 0.7
                        )
                        .from(
                            q("[data-text] > *"),
                            { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 },
                            d + 0.6
                        )
                        // garis spesifikasi tergambar
                        .fromTo(
                            q("[data-specs]"),
                            { "--line": 0 },
                            { "--line": 1, duration: 0.9, ease: "power2.out" },
                            d + 0.8
                        )
                        .from(
                            q("[data-spec]"),
                            { y: 16, opacity: 0, duration: 0.6, stagger: 0.06 },
                            d + 0.9
                        )
                        .from(
                            q("[data-button]"),
                            { y: 16, opacity: 0, duration: 0.6 },
                            d + 1.2
                        );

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
                            d + 0.9
                        );
                    });

                    // 3. Parallax: foto bergeser pelan di dalam bingkainya saat scroll
                    const zoom = card.querySelector("[data-zoom]");
                    if (zoom) {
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
                    }
                });
            });
        },
        { scope: root }
    );

    return <div ref={root}>{children}</div>;
}