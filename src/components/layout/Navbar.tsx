import Link from 'next/link';
import SearchInput from '@/components/features/SearchInput/SearchInput';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Movix
      </Link>
      <div className={styles.navLinks}>
        <SearchInput />
        <Link href="/">Início</Link>
        <Link href="/watchlist">Minha Lista</Link>
      </div>
    </nav>
  );
}