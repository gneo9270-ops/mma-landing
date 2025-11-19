import styles from './Features.module.css';

const features = [
    {
        title: "Muay Thai",
        desc: "The art of 8 limbs. Master striking with punches, kicks, knees, and elbows in our high-intensity classes.",
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 5v14M18 5v14M3 12h18" />
            </svg>
        )
    },
    {
        title: "Brazilian Jiu-Jitsu",
        desc: "Learn the gentle art. Focus on grappling, ground fighting, and submission holds for self-defense.",
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
        )
    },
    {
        title: "Boxing",
        desc: "Sharpen your hands. Improve footwork, head movement, and punching power with professional coaching.",
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
        )
    },
    {
        title: "Strength & Conditioning",
        desc: "Build the engine. Functional fitness designed to improve your explosive power and endurance.",
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.5 17h11" />
                <path d="M6 20v-2a6 6 0 1 1 12 0v2" />
                <rect x="4" y="4" width="16" height="8" rx="2" />
            </svg>
        )
    }
];

const Features = () => {
    return (
        <section id="features" className={styles.features}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.sectionTitle}>Train Like a <span>Champion</span></h2>
                    <p className="text-secondary">World-class instruction in a state-of-the-art facility.</p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{feature.icon}</div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDesc}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
