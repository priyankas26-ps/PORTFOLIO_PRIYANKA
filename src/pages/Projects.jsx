const projectsList = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website created to showcase my skills, projects, and contact details.",
    link: "https://priyankas26-ps.github.io/PORTFOLIO_PRIYANKA/"
  },
  {
    title: "Labourlink",
    description:
      "Labourlink — a job-listing / labour marketplace project connecting construction workers with contractors. Built with React and React Router.",
    link: "https://priyankas26-ps.github.io/labourlink/"
  }
];

export default function Projects() {
  return (
    <>
      <h1>My Projects</h1>
      <div className="projects">
        {projectsList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
