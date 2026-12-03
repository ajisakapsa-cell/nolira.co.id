import style from "./header.module.css";
import Navigation from "./Navigation";

export default function Header() {
    return(
        <header className={style.header}>
            <Navigation/>
        </header>
    )
}