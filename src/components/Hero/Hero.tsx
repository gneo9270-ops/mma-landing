import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <div className={styles.badge}>#1 MMA Gym in the City</div>
                <h1 className={styles.title}>
                    Unleash Your <br />
                    <span>Inner Fighter</span>
                </h1>
                <p className={styles.subtitle}>
                    Join the elite community of fighters. Whether you want to compete or just get in the best shape of your life, we have the class for you.
                </p>
                <div className={styles.ctaGroup}>
                    <Link href="#pricing" className="btn btn-primary">
                        Start Free Trial
                    </Link>
                    <Link href="#classes" className="btn btn-outline">
                        View Schedule
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
