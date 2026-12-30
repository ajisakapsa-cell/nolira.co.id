import style from "./types.module.css";
import TypesAnimation from "./TypesAnimation";
import TypesShowcase, { type HouseType } from "./TypesShowcase";

import type1 from "@/assets/images/type-a.jpg";
import type2 from "@/assets/images/type-b.jpg";
import type3 from "@/assets/images/type-c.jpg";

const specs = (kamar: number, tanah: number, bangunan: number) => [
    { label: "Kamar Tidur", value: kamar, suffix: " + 1" },
    { label: "Kamar Mandi", value: 3, suffix: " + 1" },
    { label: "Luas Tanah", value: tanah, suffix: " m²" },
    { label: "Luas Bangunan", value: bangunan, suffix: " m²" },
];

// Data contoh, ganti dengan data asli
const types: HouseType[] = [
    {
        id: "a",
        name: "Type A",
        tagline: "Lebih Banyak Ruang untuk Berbagai Kebutuhan",
        text: "Ruang yang lebih luas dengan empat kamar tidur untuk mengakomodasi kebutuhan setiap anggota keluarga.",
        image: type1,
        specs: specs(4, 190, 150),
    },
    {
        id: "b",
        name: "Type B",
        tagline: "Ruang Nyaman untuk Keseharian Keluarga",
        text: "Hunian dengan tata ruang yang mendukung kebutuhan keluarga, mulai dari beristirahat hingga menikmati waktu bersama.",
        image: type2,
        specs: specs(3, 78, 106),
    },
    {
        id: "c",
        name: "Type C",
        tagline: "Kenyamanan dalam Ruang yang Efisien",
        text: "Pilihan hunian dengan ruang yang tertata untuk menemani aktivitas dan keseharian keluarga.",
        image: type3,
        specs: specs(3, 60, 81),
    },
];

export default function Types() {
    return (
        <section className={style.section} id="tipe-rumah">
            <TypesAnimation>
                <div className={style.heading} data-heading>
                    <h2>Ruang untuk Setiap Cerita</h2>
                    <p>Setiap keluarga memiliki kebutuhan yang berbeda. Nolira menghadirkan pilihan hunian dengan ruang dan karakteristik yang dirancang untuk mendukung kehidupan keluarga.</p>
                </div>
                <TypesShowcase types={types} />
            </TypesAnimation>
        </section>
    );
}