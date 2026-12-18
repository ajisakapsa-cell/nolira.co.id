import style from "./usp.module.css";
import UspAnimation from "./UspAnimation";

// Isi di bawah hanya contoh, silakan ganti dengan kelebihan Nolira yang sebenarnya
const items = [
    {
        title: "Lorem ipsum dolor",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Sit amet consectetur",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Adipiscing elit",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Sed do eiusmod",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        title: "Tempor incididunt",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
];

export default function Usp() {
    return (
        <UspAnimation className={style.usp}>
            <div className={style.inner}>
                <div className={style.head} data-headwrap>
                    <h2 className={`${style.title} ${style.reveal}`} data-head>
                        Lorem ipsum dolor sit amet
                    </h2>
                    <p className={`${style.desc} ${style.reveal}`} data-head>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>

                <ul className={style.list}>
                    {items.map((item, i) => (
                        <li className={style.row} key={item.title} data-row>
                            <span className={style.line} data-line />
                            <div className={style.rowInner}>
                                <span
                                    className={`${style.number} ${style.reveal}`}
                                    data-part
                                    data-depth="1.5"
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h3
                                    className={`${style.rowTitle} ${style.reveal}`}
                                    data-part
                                    data-depth="1"
                                >
                                    {item.title}
                                </h3>
                                <p
                                    className={`${style.rowDesc} ${style.reveal}`}
                                    data-part
                                    data-depth="2"
                                >
                                    {item.desc}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </UspAnimation>
    );
}