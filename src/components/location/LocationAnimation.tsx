"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LocationAnimation({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(ref);
        const on = (selector: string, start = "top 80%") => ({
          trigger: q(selector)[0],
          start,
          once: true,
        });

        // Judul + paragraf
        gsap
          .timeline({ scrollTrigger: on("[data-header]") })
          .from(q("[data-word]"), {
            yPercent: 130,
            rotation: 12,
            scale: 1.4,
            transformOrigin: "0% 100%",
            duration: 1.1,
            stagger: 0.09,
            ease: "expo.out",
          })
          .from(
            q("[data-lead]"),
            {
              y: 40,
              autoAlpha: 0,
              filter: "blur(14px)",
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.7",
          );

        // Tab + kartu tempat
        gsap
          .timeline({ scrollTrigger: on("[data-panel]") })
          .from(q("[data-tabs] button"), {
            y: 12,
            autoAlpha: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: "power2.out",
          })
          .from(
            q("[data-list] li"),
            {
              x: (i: number) => (i % 2 ? 160 : -160),
              rotationY: (i: number) => (i % 2 ? -70 : 70),
              scale: 0.7,
              autoAlpha: 0,
              transformPerspective: 800,
              duration: 1,
              stagger: 0.12,
              ease: "back.out(1.6)",
              clearProps: "transform",
            },
            "-=0.4",
          );

        // Peta terbuka dari tengah
        gsap
          .timeline({ scrollTrigger: on("[data-map]", "top 75%") })
          .fromTo(
            q("[data-map]"),
            { clipPath: "inset(48% 48% 48% 48% round 200px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 5px)",
              duration: 1.6,
              ease: "expo.inOut",
              clearProps: "clipPath",
            },
          )
          .from(
            q("[data-map] iframe"),
            {
              scale: 1.6,
              duration: 1.8,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.4,
          );

        // Alamat + tombol
        gsap
          .timeline({ scrollTrigger: on("[data-footer]", "top 92%") })
          .from(q("[data-footer] address"), {
            y: 30,
            autoAlpha: 0,
            duration: 0.6,
          })
          .from(
            q("[data-footer] a"),
            {
              scale: 0,
              autoAlpha: 0,
              duration: 1.2,
              ease: "elastic.out(1, 0.4)",
            },
            "-=0.3",
          );
      },
      ref,
    );

    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}