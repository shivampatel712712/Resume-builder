function Projects() {

  const projects = [

    {
      title: "Employee Management System",
      badge: "Full Stack",
      summary:
        "Comprehensive system for managing employee records with role-based access and intuitive dashboard.",
      highlights: [
        "Dynamic CRUD operations for employee records with search functionality",
        "Secure authentication system with password encryption",
        "Responsive UI with modern styling and mobile compatibility"
      ],
      tags: ["HTML", "CSS", "JavaScript", "MySQL", "Node.js"]
    },

    {
      title: "Inventory Tracking Portal",
      badge: "Web Application",
      summary:
        "Real-time inventory monitoring system for small businesses with low-stock alerts.",
      highlights: [
        "Interactive dashboard with real-time inventory statistics",
        "Automated low-stock notifications via email",
        "Export functionality for inventory reports"
      ],
      tags: ["JavaScript", "MySQL", "React", "Git"]
    },

    {
      title: "Personal Portfolio Website",
      badge: "Responsive Design",
      summary:
        "Modern portfolio showcasing projects and skills with smooth animations and clean layout.",
      highlights: [
        "Fully responsive design optimized for all devices",
        "Interactive skill showcase with animated progress bars",
        "Integrated contact form with validation"
      ],
      tags: ["HTML", "CSS", "JavaScript", "React", "GitHub"]
    }
  ]

  return (

    <section
      className="zp-project-section"
      aria-labelledby="projects-heading"
    >

      <h2
        id="projects-heading"
        className="zp-main-heading"
      >
        Featured projects
      </h2>

      <div className="zp-project-list">

        {
          projects.map((project) => (

            <article
              key={project.title}
              className="zp-project-card"
            >

              <div className="zp-project-top">

                <h3>
                  {project.title}
                </h3>

                <span className="zp-project-badge">
                  {project.badge}
                </span>

              </div>

              <p className="zp-project-description">
                {project.summary}
              </p>

              <ul className="zp-project-highlights">

                {
                  project.highlights.map((line) => (

                    <li key={line}>
                      {line}
                    </li>

                  ))
                }

              </ul>

              <div className="zp-project-tags">

                {
                  project.tags.map((tag) => (

                    <span
                      key={`${project.title}-${tag}`}
                      className="zp-tag"
                    >
                      {tag}
                    </span>

                  ))
                }

              </div>

            </article>

          ))
        }

      </div>

    </section>
  )
}

export default Projects
