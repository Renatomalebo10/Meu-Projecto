import Link from "next/link"
import styles from "./Navbar.module.css"

export default function Navbar(){
    return(
        <div>
            <ul className={styles.navbar}>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/products">Produtos</Link>
                </li> 
                <li>
                    <Link href="/about">About</Link>
                </li>
            </ul>
        </div>
    )
}