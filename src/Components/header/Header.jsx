import React from "react";

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>لوگو</div>
      <nav dir="rtl">
        <ul style={styles.navList}>
          <li style={styles.navItem}>
            <a href="#home" style={styles.link}>
              خانه
            </a>
          </li>
          <li style={styles.navItem}>
            <a href="#about" style={styles.link}>
              درباره ما
            </a>
          </li>
          <li style={styles.navItem}>
            <a href="#services" style={styles.link}>
              خدمات
            </a>
          </li>
          <li style={styles.navItem}>
            <a href="#contact" style={styles.link}>
              تماس با ما
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "rgb(17 24 39 / var(--tw-bg-opacity, 1))",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "24px",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    gap: "15px",
  },
  navItem: {},
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500",
  },
};
