import style from "./value.module.css";
import Image from "next/image";
import Hangat from "../../assets/images/gate.png";
import ValueAnimation from "./ValueAnimation";

const points = [
    {
        title: "Lorem ipsum",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Dolor sit amet",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Consectetur adipiscing",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Sed do eiusmod",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
];

export default function Value() {
    return (
        <section className={style.section}>
            <ValueAnimation>
                <div className={style.heading} data-heading>
                    <h2>Lorem ipsum dolor sit amet</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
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