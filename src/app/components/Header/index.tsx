import Link from "next/link";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.header__logo}>
        <h1>Cinelista</h1>
      </Link>
      <nav className={styles.header__nav}>
        <Link href="/">Início</Link>
        <Link href="/filmes/em-alta">Em alta</Link>
        <Link href="/filmes/populares">Populares</Link>
        <Link href="/filmes/top-filmes">Top Filmes</Link>
      </nav>
    </header>
  );
};

export default Header;