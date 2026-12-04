"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ValueAnimation({
    children,
}: {
    children: React.ReactNode;
}) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            // Dilewati bagi pengguna yang mengaktifkan "reduce motion"
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // 1. Heading dan paragraf
                gsap.from("[data-heading] > *", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.12,
                    scrollTrigger: {
                        trigger: "[data-heading]",
                        start: "top 80%",
                    },
                });

                // 2. Foto melebar mengikuti scroll
                gsap.fromTo(
                    "[data-image]",
                    { clipPath: "inset(10% 10% 10% 10% round 28px)" },
                    {
                        clipPath: "inset(0% 0% 0% 0% round 20px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: "[data-image]",
                            start: "top 90%",
                            end: "top 30%",
                            scrub: true,
                        },
                    }
                );

                // 3. Isi foto zoom-out pelan
                gsap.fromTo(
                    "[data-image] img",
                    { scale: 1.25 },
                    {
                        scale: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: "[data-image]",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    }
                );

                // 4. Poin muncul satu per satu
                gsap.from("[data-item]", {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.12,
                    clearProps: "transform,opacity", // lepas style inline agar hover CSS bisa bekerja
                    scrollTrigger: {
                        trigger: "[data-points]",
                        start: "top 85%",
                    },
                });

                // 5. Garis atas poin "tergambar" dari kiri
                gsap.fromTo(
                    "[data-item]",
                    { "--line": 0 },
                    {
                        "--line": 1,
                        duration: 1,
                        ease: "power2.out",
                        stagger: 0.12,
                        scrollTrigger: {
                            trigger: "[data-points]",
                            start: "top 85%",
                        },
                    }
                );
            });
        },
        { scope: root }
    );

    return <div ref={root}>{children}</div>;
}