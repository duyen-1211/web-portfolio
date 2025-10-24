import React from "react";

import styles from "./Girl.module.css";
import { getImageUrl } from "../../utils";

export const Girl = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Duyen</h1>
        <p className={styles.description}>
          I'm a fourth-year student majoring in Software Engineer.
        </p>
        <a href="mailto:dyennie2004@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>
      <img
        src="/assets/girl/girlImage.png"
        alt="Image of me"
        className={styles.girlImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};