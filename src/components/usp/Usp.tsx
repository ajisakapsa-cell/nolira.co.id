import Image from "next/image";
import style from "./usp.module.css";
import foto1 from "@/assets/images/type-a.jpg";
import foto2 from "@/assets/images/type-b.jpg";
import foto3 from "@/assets/images/gate.png";
import UspAnimation from "./UspAnimation";

const items = [
    {
        title: "Flexible Living",
        head: "Ruang yang mengikuti kebutuhan keluarga",
        image: foto1,
        desc: "Dengan pilihan ruang yang lebih fleksibel, setiap hunian dirancang untuk mengikuti kebutuhan keluarga, baik untuk beristirahat, bekerja, maupun aktivitas lainnya.",
    },
    {
        title: "Managed Living",
        head: "Kawasan yang tetap kami kelola",
        image: foto2,
        desc: "Berbeda dari pengelolaan kawasan yang dialihkan kepada warga setelah seluruh unit terjual, Nolira tetap mempertahankan pengelolaan kawasan di bawah tanggung jawab perusahaan.",
    },
    {
        title: "Well-Organized Living",
        head: "Lingkungan rapi sejak direncanakan",
        image: foto3,
        desc: "Mulai dari jaringan kabel bawah tanah hingga penempatan fasilitas pendukung, setiap elemen kawasan direncanakan untuk menciptakan lingkungan yang lebih rapi dan terorganisasi.",
    },
];

export default function Usp() {
    return (
        <UspAnimation className={style.usp}>
            <div className={style.inner}>
                <div className={style.head} data-headwrap>
                    <h2 className={style.title} data-head>Lebih dari Sekadar Tempat Tinggal</h2>
                    <p className={style.desc} data-head>
                        Kenyamanan tempat tinggal tidak hanya ditentukan oleh bangunan, tetapi juga oleh bagaimana ruang dan lingkungan di sekitarnya dirancang serta dikelola.
                    </p>
                </div>

                <ul className={style.list}>
                    {items.map((item, i) => (
                        <li className={style.row} key={item.title} data-row>
                            <div className={style.card} data-card>
                                <span className={style.tab}>{item.title}</span>
                                <div className={style.body}>
                                    <div className={style.copy}>
                                        <h3 className={style.rowTitle}>{item.head}</h3>
                                        <p className={style.rowDesc}>{item.desc}</p>
                                    </div>
                                    <div className={style.media}>
                                        <Image
                                            src={item.image}
                                            alt={`${item.title} di Nolira`}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 55vw"
                                            className={style.photo}
                                            data-photo
                                        />
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </UspAnimation>
    );
}