import { useState } from 'react';
import './Projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  websiteUrl?: string;
  privateRepo?: boolean;
}

const projectsData: Project[] = [

  {
    id: 1,
    title: "Amigos House Buyer",
    description: "Launched a pro-bono web app for a local real-estate business. The page validates seller submissions, filters bots with a honeypot, and emails leads via Nodemailer over SMTP.",
    technologies: ["HTML", "CSS", "Astro", "JavaScript", "Vercel"],
    websiteUrl: "https://amigoshousebuyer.com/",
    privateRepo: true,
  },
  {
    id: 2,
    title: "Orbit Discord Agent",
    description: "A Discord bot I made for me and my friends. It serves as a AI-assistant for our servers. Runs on a Replit VM across 3+ servers serving 60+ members. Now implementing a routing agent orchestration layer for summarization, coding and research agents.",
    technologies: ["Python", "Discord API", "OpenAI API"],
    privateRepo: true,
  },
  {
    id: 3,
    title: "ShipRole",
    description: "Building a job marketplace with a team of 5, facilitating job seekers and recruiters to find, post, and manage jobs. Full-stack features: geolocation search, skill-based recommendations, authentication, and administration.",
    technologies: ["Django 5.0", "Python", "SQLite", "GitHub Copilot", "SonarQube on GCP"],
    websiteUrl: "https://group7website.pythonanywhere.com",
    privateRepo: true,
  },
  {
    id: 4,
    title: "Ribbit - Autonomous Robot",
    description: "3D-printed an autonomous robot programmed on an Arduino using C++ to trigger motor movements and track objects",
    technologies: ["C++", "Arduino"],
    liveUrl: "https://youtu.be/OMRBRlsXD_Q?si=KGbRw5iiSUkhO-XG",
  },
    
];

export default function Projects() {
  const [filter, setFilter] = useState<string>('all');

  const allTechnologies = Array.from(
    new Set(projectsData.flatMap(p => p.technologies))
  );

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.technologies.includes(filter));

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="filter-buttons">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        {allTechnologies.map(tech => (
          <button
            key={tech}
            className={filter === tech ? 'active' : ''}
            onClick={() => setFilter(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-heading">
              <h3>{project.title}</h3>
              {project.privateRepo && (
                <span className="private-repo-label">Private Repo</span>
              )}
            </div>
            <p>{project.description}</p>

            <div className="technologies">
              {project.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>

            <div className="project-links">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub &rarr;
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live Demo &rarr;
                </a>
              )}
              {project.websiteUrl && (
                <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                  Website &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
        <a
          className="github-profile-card"
          href="https://github.com/SammysHyper"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Samuel Gonzalez on GitHub"
        >
          <img src="/logos/github.png" alt="" />
        </a>
      </div>
    </section>
  );
}
