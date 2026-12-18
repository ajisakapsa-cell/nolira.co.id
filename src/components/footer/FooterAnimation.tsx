"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIXELS_PER_SECOND = 60; // kecepatan marquee, makin besar makin cepat

// true  = animasi berhenti kalau sistem operasi mematikan animasi (disarankan untuk produksi)
// false = animasi selalu jalan (berguna untuk mengetes kalau di layarmu terlihat diam)
const RESPECT_REDUCED_MOTION = true;

export default function FooterAnimation({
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

            const query = RESPECT_REDUCED_MOTION
                ? "(prefers-reduced-motion: no-preference)"
                : "(min-width: 0px)";

            mm.add(query, () => {
                // Marquee: track berisi dua grup identik, geser sejauh satu grup lalu ulang
                const track = root.current?.querySelector<HTMLElement>("[data-track]");
                if (track) {
                    const distance = track.scrollWidth / 2;
                    gsap.to(track, {
                        x: -distance,
                        duration: distance / PIXELS_PER_SECOND,
                        ease: "none",
                        repeat: -1,
                    });
                }

                // Kolom tautan muncul berurutan saat terlihat
                const cols = root.current?.querySelector("[data-cols]");
                if (cols) {
                    gsap.fromTo(
                        "[data-col]",
                        { y: 24, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.8,
                            ease: "power3.out",
                            stagger: 0.1,
                            scrollTrigger: {
                                trigger: cols,
                                start: "top 90%",
                                once: true,
                            },
                        }
                    );
                }
            });
        },
        { scope: root }
    );

    return (
        <footer ref={root} className={className}>
            {children}
        </footer>
    );
}