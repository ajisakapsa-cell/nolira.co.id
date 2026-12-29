"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ValueAnimation({ children }: { children: React.ReactNode }) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("[data-heading] > *", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.12,
                    scrollTrigger: { trigger: "[data-heading]", start: "top 80%" },
                });

                // Bingkai foto melebar mengikuti scroll
                gsap.fromTo(
                    "[data-image]",
                    { clipPath: "inset(10% 10% 10% 10% round 28px)" },
                    {
                        clipPath: "inset(0% 0% 0% 0% round 20px)",
                        ease: "none",
                        scrollTrigger: { trigger: "[data-image]", start: "top 90%", end: "top 30%", scrub: true },
                    }
                );

                // Foto zoom-out pelan
                gsap.fromTo(
                    "[data-image] img",
                    { scale: 1.2 },
                    {
                        scale: 1,
                        ease: "none",
                        scrollTrigger: { trigger: "[data-image]", start: "top bottom", end: "bottom top", scrub: true },
                    }
                );

                gsap.from("[data-item]", {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.12,
                    clearProps: "transform,opacity",
                    scrollTrigger: { trigger: "[data-points]", start: "top 85%" },
                });
            });
        },
        { scope: root }
    );

    return <div ref={root}>{children}</div>;
}