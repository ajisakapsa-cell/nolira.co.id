import style from "./value.module.css";
import Image from "next/image";
import Hangat from "../../assets/images/value.png";
import ValueAnimation from "./ValueAnimation";

const points = [
    {
        title: "Kehangatan",
        text: "Tempat untuk berbagi cerita, menciptakan kenangan, dan menikmati kebersamaan.",
    },
    {
        title: "Ketenangan",
        text: "Tempat untuk melepas penat, menenangkan pikiran, dan menikmati waktu sendiri.",
    },
    {
        title: "Kenyamanan",
        text: "Setiap tempat dirancang untuk mendukung kebutuhan dan aktivitas keluargamu",
    },
    {
        title: "Keseimbangan",
        text: "Tempat untuk Menemukan keseimbangan antara kesibukan, kebersamaan, dan diri sendiri.",
    },
];

export default function Value() {
    return (
        <section className={style.section}>
            <ValueAnimation>
                <div className={style.heading} data-heading>
                    <h2>Bukan Sekadar Tempat Tinggal</h2>
                    <p>Nolira menghadirkan tempat tinggal untuk menjadi bagian dari setiap perjalanan kehidupanmu.</p>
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