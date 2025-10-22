import ProjectCard from "../components/ProjectCard";
import styles from "./page.module.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce platform built with Next.js and PostgreSQL. Features include product catalog, shopping cart, and payment integration.",
      image: "https://via.placeholder.com/400?text=E-Commerce+Platform",
      technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe"],
      link: "https://github.com",
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates. Built with React and Firebase for a seamless user experience.",
      image: "https://via.placeholder.com/400?text=Task+Management",
      technologies: ["React", "Firebase", "Tailwind CSS", "JavaScript"],
      link: "https://github.com",
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "A responsive weather application that displays current weather and forecasts. Integrates with weather APIs and uses geolocation.",
      image: "https://via.placeholder.com/400?text=Weather+Dashboard",
      technologies: ["React", "Axios", "API Integration", "CSS"],
      link: "https://github.com",
    },
    {
      id: 4,
      title: "Blog Platform",
      description:
        "A modern blogging platform with markdown support, user authentication, and comment system. Built with Next.js and MongoDB.",
      image: "https://via.placeholder.com/400?text=Blog+Platform",
      technologies: ["Next.js", "MongoDB", "Authentication", "Markdown"],
      link: "https://github.com",
    },
    {
      id: 5,
      title: "Social Media Analytics",
      description:
        "Analytics dashboard for social media metrics. Features data visualization, real-time updates, and custom reports.",
      image: "https://via.placeholder.com/400?text=Social+Analytics",
      technologies: ["React", "Chart.js", "Node.js", "MongoDB"],
      link: "https://github.com",
    },
    {
      id: 6,
      title: "Mobile Fitness Tracker",
      description:
        "A fitness tracking application with workout logging, progress tracking, and goal setting features.",
      image: "https://via.placeholder.com/400?text=Fitness+Tracker",
      technologies: ["React Native", "Firebase", "TypeScript"],
      link: "https://github.com",
    },
  ];

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Projects</h1>
        <p className={styles.subtitle}>
          Explore some of my recent work and projects I am proud of
        </p>
      </div>

      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            technologies={project.technologies}
            link={project.link}
          />
        ))}
      </div>
    </main>
  );
}
