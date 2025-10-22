import Image from "next/image";
import styles from "./page.module.css";

export default function About() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>About Me</h1>

        <div className={styles.content}>
          <div className={styles.textSection}>
            <h2>Who I Am</h2>
            <p>
              Hello! I am a passionate full-stack developer with a keen interest
              in building web applications that make a difference. I have been
              working in the tech industry for several years, constantly learning
              and evolving my skills.
            </p>

            <h2>My Journey</h2>
            <p>
              My journey in web development started with a curiosity about how
              websites work. Over the years, I have developed expertise in modern
              frameworks and technologies. I am committed to writing clean, maintainable
              code and following best practices.
            </p>

            <h2>What I Do</h2>
            <p>
              I specialize in building full-stack web applications using React,
              Next.js, and Node.js. I focus on creating user-friendly interfaces
              and robust backend systems. I am also passionate about performance
              optimization, accessibility, and responsive design.
            </p>

            <h2>Beyond Code</h2>
            <p>
              When I am not coding, I enjoy contributing to open-source projects,
              writing technical blogs, and mentoring junior developers. I believe
              in continuous learning and staying updated with the latest trends
              in web development.
            </p>
          </div>

          <div className={styles.imageSection}>
            <Image
              src="https://via.placeholder.com/400?text=About+Me"
              alt="About Me"
              width={400}
              height={500}
              priority
            />
          </div>
        </div>

        {/* Experience Section */}
        <section className={styles.experience}>
          <h2>Experience</h2>
          <div className={styles.experienceGrid}>
            <div className={styles.experienceCard}>
              <h3>Senior Developer</h3>
              <p className={styles.company}>Tech Company Inc.</p>
              <p className={styles.period}>2022 - Present</p>
              <p className={styles.description}>
                Led development of multiple web applications, mentored junior developers,
                and implemented best practices across the team.
              </p>
            </div>

            <div className={styles.experienceCard}>
              <h3>Full Stack Developer</h3>
              <p className={styles.company}>Digital Solutions LLC</p>
              <p className={styles.period}>2020 - 2022</p>
              <p className={styles.description}>
                Developed and maintained web applications using React and Node.js.
                Worked on responsive design and performance optimization.
              </p>
            </div>

            <div className={styles.experienceCard}>
              <h3>Junior Developer</h3>
              <p className={styles.company}>Web Innovations Co.</p>
              <p className={styles.period}>2018 - 2020</p>
              <p className={styles.description}>
                Started my career learning web development fundamentals and contributing
                to various frontend projects.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
