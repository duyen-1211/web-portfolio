import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import styles from "./Navbar.module.css";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsFixed(true);
        document.body.classList.add("has-fixed-navbar");
      } else {
        setIsFixed(false);
        document.body.classList.remove("has-fixed-navbar");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className={`${styles.navbar} ${isFixed ? styles.fixed : ""}`}>
      <Link
        className={styles.title}
        to="/"
        onClick={(e) => {
          e.preventDefault(); // ngăn reload trang
          scrollToTop();      // cuộn lên đầu
        }}
      >
        Portfolio
      </Link>

      <div className={styles.menu}>
        <img
          className={styles.menuBtn}
          src={
            menuOpen
              ? "/assets/nav/closeIcon.png"
              : "/assets/nav/menuIcon.png"
          }
          alt="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        />

        <ul
          className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`}
          onClick={() => setMenuOpen(false)}
        >
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>

          <li><Link to="/blog">Blog</Link></li>

          <li>
            <button
              onClick={toggleTheme}
              className={`${styles.themeToggle} ${
                theme === "light" ? styles.light : styles.dark
              }`}
              aria-label="Toggle theme"
            >
              <div className={styles.toggleCircle}>
                {theme === "dark" ? "🌙" : "☀️"}
              </div>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};
