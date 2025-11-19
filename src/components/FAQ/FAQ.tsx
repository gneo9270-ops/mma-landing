'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
    {
        q: "Do I need experience to join?",
        a: "Not at all! We have classes for all levels, from complete beginners to professional fighters. Our 'Foundations' classes are perfect for getting started."
    },
    {
        q: "What equipment do I need?",
        a: "For your first class, just bring comfortable workout clothes and a water bottle. We have loaner gloves. Once you sign up, we can recommend the gear you'll need based on your classes."
    },
    {
        q: "Is there a contract?",
        a: "We offer both month-to-month options and discounted annual commitments. You can choose what works best for you."
    },
    {
        q: "Can I try a class for free?",
        a: "Yes! We offer a free trial class for local residents. Just click the 'Start Free Trial' button to schedule your visit."
    },
    {
        q: "Do you offer personal training?",
        a: "Yes, our coaches are available for 1-on-1 sessions to help you refine your technique or reach specific fitness goals faster."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className={styles.faq}>
            <div className={styles.container}>
                <div className="text-center mb-lg">
                    <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Frequently Asked <span style={{ color: 'var(--primary-color)' }}>Questions</span>
                    </h2>
                </div>

                <div className={styles.list}>
                    {faqs.map((faq, index) => (
                        <div key={index} className={`${styles.item} ${activeIndex === index ? styles.active : ''}`}>
                            <button className={styles.question} onClick={() => toggleFAQ(index)}>
                                {faq.q}
                                <span className={styles.icon}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </span>
                            </button>
                            <div className={styles.answer}>
                                <p>{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
