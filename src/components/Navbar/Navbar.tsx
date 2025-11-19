import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Iron<span>Cage</span> MMA
                </Link>

                <ul className={styles.navLinks}>
                    <li><Link href="#features" className={styles.navLink}>Features</Link></li>
                    <li><Link href="#classes" className={styles.navLink}>Classes</Link></li>
                    <li><Link href="#pricing" className={styles.navLink}>Pricing</Link></li>
                    <li><Link href="#faq" className={styles.navLink}>FAQ</Link></li>
                </ul>

                <Link href="#pricing" className={`btn btn-primary ${styles.ctaButton}`}>
                    Join Now
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
