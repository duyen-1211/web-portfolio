import React from "react";
import styles from "./Experience.module.css";
import history from "../../data/history.json";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Experience & Education</h2>

      <div className={styles.timelineContainer}>
        {/* 🎓 Education Timeline */}
        <div className={styles.timeline}>
          <h3 className={styles.sectionTitle}>
            <span className={styles.icon}>🎓</span> Education
          </h3>
          <ul>
            {history.education.map((edu, index) => (
              <li key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h4>{edu.school}</h4>
                  <p className={styles.role}>{edu.degree}</p>
                  <p className={styles.date}>
                    {edu.startDate} - {edu.endDate}
                  </p>
                  <p>{edu.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* 💼 Work Experience Timeline */}
        <div className={styles.timeline}>
          <h3 className={styles.sectionTitle}>
            <span className={styles.icon}>💼</span> Experience
          </h3>
          <ul>
            {history.experience.map((exp, index) => (
              <li key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h4>{exp.company}</h4>
                  <p className={styles.role}>{exp.role}</p>
                  <p className={styles.date}>
                    {exp.startDate} - {exp.endDate}
                  </p>
                  <p>{exp.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
