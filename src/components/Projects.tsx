import { projects } from '../data/projects';

function Projects() {
  if (projects.length === 0) {
    return <p className="text-neutral-500">No projects yet.</p>;
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.title} className="border border-neutral-200 p-6">
          <h3 className="font-medium">
            {project.link ? (
              <a href={project.link} className="hover:underline">
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="mt-2 text-neutral-600">{project.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default Projects;
