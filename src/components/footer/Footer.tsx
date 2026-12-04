import { cacheLife } from "next/cache";
import style from "./footer.module.css";

export default async function Footer() {
    "use cache";
    cacheLife("days");

    const year = new Date().getFullYear();

    return (
        <footer className={style.footer}>
            <div>
                <div className={style.copy}>
                    <p>&copy; {year} Nolira.id. All Rights Reserved.</p>
                </div>
                <div className={style.pages}>
                    <li>Terms & Conditions</li>
                    <li>Privacy Policy</li>
                </div>
            </div>
        </footer>
    );
}