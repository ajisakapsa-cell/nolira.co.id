"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Building2,
  Fuel,
  GraduationCap,
  HeartPulse,
  MapPin,
  Navigation,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { GROUPS, PROJECT, SHOW_TIMES, type Place } from "./data";
import styles from "./Location.module.css";

const enc = encodeURIComponent;

// Kuncinya harus sama dengan "title" di data.ts
const ICONS: Record<string, LucideIcon> = {
  SPBU: Fuel,
  "Fasilitas kesehatan": HeartPulse,
  "Pusat perbelanjaan": ShoppingBag,
  "Kawasan bisnis": Building2,
  "Fasilitas pendidikan": GraduationCap,
};

export default function LocationMap() {
  const [group, setGroup] = useState(GROUPS[0]);
  const [active, setActive] = useState<Place | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const prevGroup = useRef(group);

  // Animasi daftar saat kategori diganti
  useEffect(() => {
    if (prevGroup.current === group) return;
    prevGroup.current = group;

    const list = listRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!list || reduceMotion) return;

    const tween = gsap.fromTo(
      list.children,
      { x: -24, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.45,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "opacity,visibility,transform",
      },
    );

    return () => {
      tween.kill();
    };
  }, [group]);

  const src = active
    ? `https://maps.google.com/maps?saddr=${enc(PROJECT.query)}&daddr=${enc(active.query)}&output=embed`
    : `https://maps.google.com/maps?q=${enc(PROJECT.query)}&z=15&output=embed`;

  const GroupIcon = ICONS[group.title] ?? MapPin;

  return (
    <div className={styles.content}>

      <div className={styles.panel} data-panel>
        <div className={styles.tabs} role="group" aria-label="Kategori fasilitas" data-tabs>
          {GROUPS.map((item) => {
            const Icon = ICONS[item.title] ?? MapPin;
            return (
              <button
                key={item.title}
                type="button"
                className={styles.tab}
                aria-pressed={item.title === group.title}
                onClick={() => {
                  setGroup(item);
                  setActive(null);
                }}
              >
                <Icon size={16} aria-hidden="true" />
                {item.title}
              </button>
            );
          })}
        </div>

        <ul ref={listRef} className={styles.list} data-list>
          {group.places.map((place) => {
            const selected = active?.name === place.name;
            return (
              <li key={place.name}>
                <button
                  type="button"
                  className={styles.place}
                  aria-pressed={selected}
                  onClick={() => setActive(selected ? null : place)}
                >
                  <span className={styles.icon}>
                    <GroupIcon size={18} aria-hidden="true" />
                  </span>
                  <span>{place.name}</span>
                  {SHOW_TIMES && <span className={styles.time}>{place.time}</span>}
                </button>
              </li>
            );
          })}
        </ul>

      </div>

      <div className={styles.mapWrap} data-map>
        <iframe
          className={styles.map}
          src={src}
          title={active ? `Rute ke ${active.name}` : `Peta lokasi ${PROJECT.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

        <div className={styles.footer} data-footer>
          <address className={styles.address}>{PROJECT.address}</address>
          <a
            className={styles.cta}
            href={`https://www.google.com/maps/dir/?api=1&destination=${enc(PROJECT.query)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={18} aria-hidden="true" />
            Petunjuk arah ke lokasi
          </a>
        </div>

    </div>
  );
}