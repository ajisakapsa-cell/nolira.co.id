import Image from "next/image";
import style from "./usp.module.css";
import foto1 from "@/assets/images/Flexible Living.jpeg";
import foto2 from "@/assets/images/Managed Living.jpeg";
import foto3 from "@/assets/images/Organized Living.jpeg";
import UspAnimation from "./UspAnimation";

const items = [
    {
        title: "Flexible Living",
        head: "Ruang yang Menyesuaikan Kebutuhan",
        image: foto1,
        desc: "Setiap hunian memiliki ruang tambahan yang dapat dimanfaatkan sesuai kebutuhan, mulai dari kamar ART, gudang, ruang kerja, hingga ruang multifungsi.",
    },
    {
        title: "Managed Living",
        head: "Pengelolaan Kawasan oleh Perusahaan",
        image: foto2,
        desc: "BNolira mempertahankan pengelolaan kawasan di bawah tanggung jawab perusahaan, termasuk setelah seluruh unit terjual.",
    },
    {
        title: "Organized Living",
        head: "Lingkungan yang Tertata dengan Baik",
        image: foto3,
        desc: "Jaringan kabel bawah tanah, penempatan utilitas yang tersembunyi, hingga area fasilitas yang tertata direncanakan untuk menjaga kerapian lingkungan.",
    },
];

export default function Usp() {
    return (
        <UspAnimation className={style.usp}>
            <div className={style.inner}>
                <div className={style.head} data-headwrap>
                    <h2 className={style.title} data-head>Lebih dari Sekadar Tempat Tinggal</h2>
                    <p className={style.desc} data-head>
                        Kenyamanan hidup tidak hanya hadir dari dalam rumah, tetapi juga dari lingkungan yang tertata dan pengelolaan kawasan yang terjaga.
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