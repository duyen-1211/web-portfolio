import React from "react";
import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About Me</h2>

      <div className={styles.content}>
        {/* FR-1.1: Thông tin cơ bản */}
        <img
          src="/assets/about/aboutImage.png"
          alt="Profile"
          className={styles.aboutImage}
        />

        <div className={styles.aboutItems}>
          {/* Thông tin cơ bản */}
          <div className={styles.aboutItem}>
            <h3>Basic Information</h3>
            <p>
              <strong>Name:</strong> Vo Thi Hong Duyen <br />
              <strong>Occupation:</strong> Software Engineering Student <br />
              <strong>Location:</strong> Ho Chi Minh City, Vietnam
            </p>
          </div>

          {/* FR-1.2: Mô tả ngắn gọn */}
          <div className={styles.aboutItem}>
            <h3>About Me</h3>
            <p>
              I’m a passionate software engineering student who enjoys building
              clean, responsive, and user-friendly web applications. My goal is
              to become a full-stack developer who can design both frontend and
              backend systems effectively.
            </p>
          </div>

          <div className={styles.aboutItem}>
            <h3>Strengths & Orientation</h3>
            <p>
              Strengths: fast learner, teamwork, and attention to detail. <br />
              Career Orientation: focus on UX/UI design and scalable web
              development.
            </p>
          </div>

          {/* FR-1.3: Liên kết đến CV */}
          <div className={styles.aboutItem}>
            <a
              href="/assets/about/VoThiHongDuyen_FullStack_Intern_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cvButton}
            >
              View My CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
