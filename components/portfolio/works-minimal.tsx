"use client";

import Image from "next/image";

import { FadeIn } from "@/components/portfolio/fade-in";
import type { ProjectCard } from "@/lib/data/projects";

type WorksMinimalProps = {
  projects: ProjectCard[];
  onOpen: (project: ProjectCard) => void;
};

export function WorksMinimal({ projects, onOpen }: WorksMinimalProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
      {projects.map((project, index) => (
        <li key={project.id}>
          <FadeIn delay={Math.min(index * 40, 240)}>
            <button
              className="group block w-full text-left focus-visible:outline-none"
              onClick={() => onOpen(project)}
              type="button"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[color:var(--surface-muted)] ring-1 ring-[color:var(--border)] transition duration-300 group-hover:ring-[#ff4f0a]/40 group-focus-visible:ring-2 group-focus-visible:ring-[#ff4f0a]">
                <Image
                  alt={`${project.title} visual`}
                  className="object-contain p-[14%] transition duration-500 group-hover:scale-[1.04]"
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  src={`/api/project-logo/${project.id}?v=${new Date(project.updatedAt).getTime()}`}
                />
              </div>
              <h2 className="mt-3 truncate text-[14px] font-bold leading-tight text-[color:var(--text)] transition group-hover:text-[#ff4f0a] sm:text-[15px]">
                {project.title}
              </h2>
              <p className="mt-0.5 truncate text-[11px] font-medium uppercase text-[color:var(--text)]/45">
                {project.category}
              </p>
            </button>
          </FadeIn>
        </li>
      ))}
    </ul>
  );
}
