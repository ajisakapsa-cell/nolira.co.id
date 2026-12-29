import style from "./value.module.css";
import ValueAnimation from "./ValueAnimation";
import ValuePoints from "./ValuePoints";

const points = [
    { title: "Kehangatan", text: "Ruang untuk menciptakan kenangan dan menikmati kebersamaan." },
    { title: "Ketenangan", text: "Tempat untuk melepas penat dan menikmati waktu sendiri." },
    { title: "Kenyamanan", text: "Ruang yang mendukung kebutuhan dan aktivitas keluarga." },
    { title: "Keseimbangan", text: "Menikmati waktu antara pekerjaan, keluarga, dan diri sendiri." },
];

export default function Value() {
    return (
        <section className={style.section}>
            <ValueAnimation>
                <div className={style.heading} data-heading>
                    <h2>Ruang untuk Menikmati Kehidupan</h2>
                    <p>Setiap detail memiliki arti dalam menciptakan tempat tinggal yang mendukung kehangatan, ketenangan, dan kenyamanan dalam kehidupan sehari-hari.</p>
                </div>
                <ValuePoints points={points} />
            </ValueAnimation>
        </section>
    );
}