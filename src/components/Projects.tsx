import { projects } from '../data/projects';

function Projects() {
  if (projects.length === 0) {
    return <p className="text-neutral-500">No projects yet.</p>;
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {projects.map((project) => (
        <li
          key={project.title}
          // fill box with colour
          className="relative border border-neutral-200 p-6 transition-colors hover:bg-accent-hover focus-within:bg-accent-hover active:bg-accent-click"
        >
          <h3 className="font-medium">
            {project.link ? (
              // the whole box is a link
              <a href={project.link} className="hover:underline after:absolute after:inset-0">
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
