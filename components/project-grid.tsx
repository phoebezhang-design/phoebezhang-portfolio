import { projects } from '@/lib/content';
export default function ProjectGrid({ limit }: { limit?: number }) {
  return <div className="project-grid">{projects.slice(0,limit).map((project,i) => (
    <article key={project.slug} id={project.slug} className="project">
      <a href={project.pdf} target="_blank" rel="noopener noreferrer" className="project-image portfolio-cover" aria-label={`View ${project.title} PDF (opens in a new tab)`}>
        <img src={project.image} alt={project.alt} width="1200" height="900" loading={i > 1 ? 'lazy' : 'eager'} />
        <span className="project-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="project-meta"><h3>{project.title}</h3><span>{project.category}</span></div>
      <p className="project-description">{project.description}</p>
      <p className="project-scope">{project.scope}</p>
      <div className="portfolio-actions">
        <a href={project.pdf} target="_blank" rel="noopener noreferrer" className="text-link">View PDF</a>
        <a href={project.pdf} download className="text-link">Download PDF</a>
        <span>{project.pages} pages · {project.size}</span>
      </div>
    </article>
  ))}</div>;
}
