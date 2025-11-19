import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h3>Iron<span>Cage</span> MMA</h3>
                        <p>Forging champions since 2010. Join the strongest community in the city.</p>
                    </div>

                    <div className={styles.column}>
                        <h4>Quick Links</h4>
                        <ul className={styles.links}>
                            <li><Link href="#features">Features</Link></li>
                            <li><Link href="#classes">Schedule</Link></li>
                            <li><Link href="#pricing">Pricing</Link></li>
                            <li><Link href="#faq">FAQ</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Contact</h4>
                        <ul className={styles.links}>
                            <li>123 Fight Club Ave</li>
                            <li>New York, NY 10012</li>
                            <li>(555) 123-4567</li>
                            <li>info@ironcagemma.com</li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Follow Us</h4>
                        <ul className={styles.links}>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Facebook</a></li>
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">YouTube</a></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} IronCage MMA. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
