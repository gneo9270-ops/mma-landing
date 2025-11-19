import styles from './Schedule.module.css';

const Schedule = () => {
    return (
        <section id="classes" className={styles.schedule}>
            <div className="container">
                <div className="text-center mb-lg">
                    <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Class <span style={{ color: 'var(--primary-color)' }}>Schedule</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Find a class that fits your lifestyle.</p>
                </div>

                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Mon</th>
                                <th>Tue</th>
                                <th>Wed</th>
                                <th>Thu</th>
                                <th>Fri</th>
                                <th>Sat</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={styles.timeCol}>06:00 AM</td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>BJJ (Gi)</div></td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>BJJ (No-Gi)</div></td>
                                <td><div className={styles.classCell}>Boxing</div></td>
                                <td>-</td>
                            </tr>
                            <tr>
                                <td className={styles.timeCol}>09:00 AM</td>
                                <td><div className={styles.classCell}>Boxing</div></td>
                                <td><div className={styles.classCell}>Conditioning</div></td>
                                <td><div className={styles.classCell}>Boxing</div></td>
                                <td><div className={styles.classCell}>Conditioning</div></td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>Open Mat</div></td>
                            </tr>
                            <tr>
                                <td className={styles.timeCol}>12:00 PM</td>
                                <td><div className={styles.classCell}>BJJ (No-Gi)</div></td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>BJJ (Gi)</div></td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>BJJ (No-Gi)</div></td>
                                <td><div className={styles.classCell}>Sparring</div></td>
                            </tr>
                            <tr>
                                <td className={styles.timeCol}>05:00 PM</td>
                                <td><div className={styles.classCell}>Kids MMA</div></td>
                                <td><div className={styles.classCell}>Kids BJJ</div></td>
                                <td><div className={styles.classCell}>Kids MMA</div></td>
                                <td><div className={styles.classCell}>Kids BJJ</div></td>
                                <td><div className={styles.classCell}>Kids Boxing</div></td>
                                <td>-</td>
                            </tr>
                            <tr>
                                <td className={styles.timeCol}>06:30 PM</td>
                                <td><div className={styles.classCell}>Muay Thai</div></td>
                                <td><div className={styles.classCell}>BJJ (Gi)</div></td>
                                <td><div className={styles.classCell}>Boxing</div></td>
                                <td><div className={styles.classCell}>BJJ (No-Gi)</div></td>
                                <td><div className={styles.classCell}>MMA Sparring</div></td>
                                <td>-</td>
                            </tr>
                            <tr>
                                <td className={styles.timeCol}>08:00 PM</td>
                                <td><div className={styles.classCell}>Advanced BJJ</div></td>
                                <td><div className={styles.classCell}>Advanced Striking</div></td>
                                <td><div className={styles.classCell}>Advanced BJJ</div></td>
                                <td><div className={styles.classCell}>Advanced Striking</div></td>
                                <td>-</td>
                                <td>-</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default Schedule;
