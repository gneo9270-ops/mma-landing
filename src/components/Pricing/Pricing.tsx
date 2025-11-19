import Link from 'next/link';
import styles from './Pricing.module.css';

const CheckIcon = () => (
    <svg className={styles.check} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const Pricing = () => {
    return (
        <section id="pricing" className={styles.pricing}>
            <div className="container">
                <div className="text-center mb-lg">
                    <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Membership <span style={{ color: 'var(--primary-color)' }}>Plans</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>No hidden fees. Cancel anytime.</p>
                </div>

                <div className={styles.grid}>
                    {/* Basic Plan */}
                    <div className={styles.card}>
                        <h3 className={styles.planName}>Punch Card</h3>
                        <div className={styles.price}>$150<span>/10 classes</span></div>
                        <ul className={styles.features}>
                            <li><CheckIcon /> Access to any class</li>
                            <li><CheckIcon /> Valid for 3 months</li>
                            <li><CheckIcon /> No commitment</li>
                            <li><CheckIcon /> Towel service included</li>
                        </ul>
                        <Link href="#" className="btn btn-outline" style={{ width: '100%', borderColor: 'rgba(255,255,255,0.2)', background: 'transparent', color: 'white' }}>
                            Get Started
                        </Link>
                    </div>

                    {/* Popular Plan */}
                    <div className={`${styles.card} ${styles.popular}`}>
                        <div className={styles.badge}>Most Popular</div>
                        <h3 className={styles.planName}>Unlimited Monthly</h3>
                        <div className={styles.price}>$129<span>/month</span></div>
                        <ul className={styles.features}>
                            <li><CheckIcon /> Unlimited access to all classes</li>
                            <li><CheckIcon /> Open gym access</li>
                            <li><CheckIcon /> 1 Free Guest Pass / month</li>
                            <li><CheckIcon /> 10% off merchandise</li>
                            <li><CheckIcon /> Free intro private session</li>
                        </ul>
                        <Link href="#" className="btn btn-primary" style={{ width: '100%' }}>
                            Join Now
                        </Link>
                    </div>

                    {/* Annual Plan */}
                    <div className={styles.card}>
                        <h3 className={styles.planName}>Annual</h3>
                        <div className={styles.price}>$1100<span>/year</span></div>
                        <ul className={styles.features}>
                            <li><CheckIcon /> All Monthly benefits</li>
                            <li><CheckIcon /> Save ~20% annually</li>
                            <li><CheckIcon /> Free Gi or Gloves upon sign up</li>
                            <li><CheckIcon /> Priority seminar access</li>
                        </ul>
                        <Link href="#" className="btn btn-outline" style={{ width: '100%', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
                            Commit & Save
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
