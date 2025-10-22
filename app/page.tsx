import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Welcome to My Portfolio</h1>
          <p className={styles.subtitle}>
            Full-Stack Developer | Problem Solver | Creative Thinker
          </p>
          <p className={styles.description}>
            I create beautiful and functional web experiences using modern
            technologies. Explore my work and get in touch!
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/projects" className={styles.primaryBtn}>
              View My Work
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Get In Touch
            </Link>
          </div>
        </div>
        <div className={styles.profileImage}>
          <Image
            src="https://via.placeholder.com/300?text=Your+Profile"
            alt="Profile"
            width={300}
            height={300}
            priority
          />
        </div>
      </section>

      {/* About Preview */}
      <section className={styles.preview}>
        <h2>About Me</h2>
        <p>
          I am a passionate developer with expertise in modern web technologies.
          I love building scalable applications and learning new tools. With
          experience in React, Next.js, and TypeScript, I create solutions that
          users love.
        </p>
        <Link href="/about" className={styles.link}>
          Learn More →
        </Link>
      </section>

      {/* Skills Preview */}
      <section className={styles.skills}>
        <h2>My Skills</h2>
        <div className={styles.skillGrid}>
          <div className={styles.skillCard}>
            <h3>Frontend</h3>
            <ul>
              <li>React</li>
              <li>Next.js</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
          <div className={styles.skillCard}>
            <h3>Backend</h3>
            <ul>
              <li>Node.js</li>
              <li>Express</li>
              <li>PostgreSQL</li>
              <li>MongoDB</li>
            </ul>
          </div>
          <div className={styles.skillCard}>
            <h3>Tools & More</h3>
            <ul>
              <li>Git & GitHub</li>
              <li>Docker</li>
              <li>REST APIs</li>
              <li>Agile</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
