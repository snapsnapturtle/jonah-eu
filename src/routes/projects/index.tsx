import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/data/projects";

export const Route = createFileRoute("/projects/")({
  component: RouteComponent,
});

const statusStyle: Record<ProjectStatus, { text: string; dot: string }> = {
  released: {
    text: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  "in development": {
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500 motion-safe:animate-blink",
  },
};

function RouteComponent() {
  return (
    <main className="flex flex-col">
      <ul className="flex flex-col gap-10">
        {projects.map((project) => (
          <li key={project.slug}>
            <div className="flex flex-row items-baseline justify-between gap-4 font-mono">
              <h2 className="font-bold text-black dark:text-offgray-50">
                <span
                  className={`mr-2.5 inline-block size-2.5 rounded-full align-middle md:mr-3 ${statusStyle[project.status].dot}`}
                />
                {project.slug}
              </h2>
              <span
                className={`text-sm text-nowrap ${statusStyle[project.status].text}`}
              >
                [{project.status}]
              </span>
            </div>
            <div className="mt-1 flex flex-row gap-2.5 md:gap-3 md:pl-[1.375rem]">
              <span className="mt-[0.3em] ml-1 h-2.5 w-1.5 shrink-0 border-b border-l border-offgray-400 md:ml-0 md:w-2.5 dark:border-offgray-600" />
              <div>
                <p className="mt-0 mb-3 last:mb-0">{project.description}</p>
                {project.links && (
                  <div className="flex flex-row flex-wrap gap-x-4 font-mono text-sm">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        rel="noreferrer noopener"
                        target="_blank"
                      >
                        {link.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
