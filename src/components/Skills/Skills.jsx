import React from "react";
import styles from "./Skills.module.css";

const skills = [
  { name: "HTML5", level: 80, color: "#E34F26" },
  { name: "CSS", level: 75, color: "#264DE4" },
  { name: "UI/UX", level: 75, color: "#F0DB4F" },
  { name: "JavaScript", level: 65, color: "#61DBFB" },
  { name: "React", level: 50, color: "#4F5B93" },
];

export const Skills = () => {
  return (
    <section id="skills" className={styles.skillsContainer}>
      <h2 className={styles.title}>Skills</h2>
      {skills.map((skill, index) => (
        <div key={index} className={styles.skillBar}>
          <div className={styles.skillLabel}>
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className={styles.progressWrapper}>
            <div
              className={styles.progressFill}
              style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
            >
              <div
                className={styles.progressDot}
                style={{ borderColor: skill.color }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
