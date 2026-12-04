import style from "./value.module.css";
import Image from "next/image";
import Hangat from "../../assets/images/value.png";
import ValueAnimation from "./ValueAnimation";

const points = [
    {
        title: "Kehangatan",
        text: "Ruang untuk berbagi cerita dan menikmati kebersamaan bersama.",
    },
    {
        title: "Ketenangan",
        text: "Suasana yang nyaman untuk beristirahat dan melepas penat.",
    },
    {
        title: "Kenyamanan",
        text: "Hunian yang mendukung aktivitas dan kebutuhan sehari-hari.",
    },
    {
        title: "Keseimbangan",
        text: "Lingkungan untuk menikmati hidup dan menjaga waktu berkualitas.",
    },
];

export default function Value() {
    return (
        <section className={style.section}>
            <ValueAnimation>
                <div className={style.heading} data-heading>
                    <h2>Tempat Terbaik Untuk Kembali</h2>
                    <p>Di tengah kesibukan dan panjangnya aktivitas sehari-hari, setiap orang membutuhkan tempat untuk berhenti sejenak.</p>
                </div>
                <div className={style.image} data-image>
                    <Image
                        src={Hangat}
                        alt="Kehangatan keluarga di perumahan Nolira"
                        width={1920}
                        height={1080}
                    />
                </div>
                <ul className={style.point} data-points>
                    {points.map((item, i) => (
                        <li key={item.title} className={style.item} data-item>
                            <span className={style.number}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </li>
                    ))}
                </ul>
            </ValueAnimation>
        </section>
    );
}