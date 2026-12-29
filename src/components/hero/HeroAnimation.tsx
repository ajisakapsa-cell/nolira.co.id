"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useLenis } from "lenis/react";

type Props = { children: ReactNode; className?: string };

export default function HeroAnimation({ children, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // Animasi masuk dan kartu melayang
  useEffect(() => {
    const mm = gsap.matchMedia(ref);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
        .from("[data-in]", { y: 32, autoAlpha: 0, stagger: 0.12 })
        .from("[data-photo]", { y: 60, autoAlpha: 0 }, "-=0.5")
        .from("[data-card]", { scale: 0.8, autoAlpha: 0, stagger: 0.15 }, "-=0.4");
    });

    mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card, i) => {
        gsap.to(card, { y: -10, duration: 2 + i * 0.3, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    });

    return () => mm.revert();
  }, []);

  // Satu kali scroll = satu gambar, halaman tetap diam
  useEffect(() => {
    const hero = ref.current;
    if (!hero || !lenis) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slides = Array.from(hero.querySelectorAll<HTMLElement>("[data-slide]"));
    const infos = Array.from(hero.querySelectorAll<HTMLElement>("[data-info]"));

    gsap.set(slides, { x: 0, xPercent: (i: number) => i * 100 });

    let index = 0;
    let busyUntil = 0;
    let lastWheel = 0;
    let lastDelta = 0;
    let touchY = 0;
    let swiped = false;

    const endY = () => hero.offsetTop + hero.offsetHeight;

    // Apakah scroll ini harus ditahan oleh hero?
    const captures = (dir: number) => {
      const y = window.scrollY;
      if (dir > 0) return y < endY() - 2;
      return y <= endY() + 2 && (index > 0 || y > 0);
    };

    const scrollTo = (top: number) =>
      lenis.scrollTo(top, { duration: 1, lock: true, force: true });

    const goTo = (next: number) => {
      index = next;

      slides.forEach((slide, i) => {
        gsap.to(slide, {
          xPercent: (i - index) * 100,
          duration: 1,
          ease: "power3.inOut",
          overwrite: true,
        });
      });

      // Isi kartu atas ikut berganti
      infos.forEach((info, i) => {
        gsap.to(info, {
          autoAlpha: i === index ? 1 : 0,
          y: i === index ? 0 : 12,
          duration: 0.5,
          delay: i === index ? 0.4 : 0,
          overwrite: true,
        });
      });
    };

    const step = (dir: number) => {
      busyUntil = performance.now() + 1100;

      if (dir > 0) {
        if (index < slides.length - 1) {
          goTo(index + 1);
          scrollTo(0);
        } else {
          scrollTo(endY());
        }
      } else if (window.scrollY > 2) {
        scrollTo(0); // kembali dari section bawah
      } else if (index > 0) {
        goTo(index - 1);
      }
    };

    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation(); // supaya Lenis tidak ikut menggulir
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY) return;
      const now = performance.now();
      const delta = Math.abs(e.deltaY);
      // Abaikan sisa dorongan trackpad dari gerakan sebelumnya
      const fresh = now - lastWheel > 150 || delta > lastDelta * 1.5;
      lastWheel = now;
      lastDelta = delta;

      const dir = Math.sign(e.deltaY);
      const busy = now < busyUntil;
      if (!busy && !captures(dir)) return;
      block(e);
      if (!busy && fresh) step(dir);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
      swiped = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      const distance = touchY - e.touches[0].clientY;
      const dir = Math.sign(distance);
      const busy = performance.now() < busyUntil;
      if (!swiped && !busy && !captures(dir)) return;
      block(e);
      if (!swiped && !busy && Math.abs(distance) > 30) {
        swiped = true;
        step(dir);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select, button, a")) return;
      const dir = ["ArrowDown", "PageDown", " "].includes(e.key)
        ? 1
        : ["ArrowUp", "PageUp"].includes(e.key)
          ? -1
          : 0;
      if (!dir || !captures(dir)) return;
      block(e);
      if (performance.now() >= busyUntil) step(dir);
    };

    const options = { passive: false, capture: true };
    window.addEventListener("wheel", onWheel, options);
    window.addEventListener("touchstart", onTouchStart, options);
    window.addEventListener("touchmove", onTouchMove, options);
    window.addEventListener("keydown", onKey, options);

    return () => {
      window.removeEventListener("wheel", onWheel, options);
      window.removeEventListener("touchstart", onTouchStart, options);
      window.removeEventListener("touchmove", onTouchMove, options);
      window.removeEventListener("keydown", onKey, options);
      gsap.killTweensOf([...slides, ...infos]);
    };
  }, [lenis]);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}