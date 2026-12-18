import Image from "next/image";
import type { Project } from "@/data/projects";
import ProjectVideo from "./ProjectVideo";

export default function ProjectCard({ project }: { project: Project }) {
  const portrait = project.format === "portrait";
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#10131A]">
      <div className="relative aspect-video overflow-hidden bg-[#090b0f]">
        <Image src={project.image} alt={project.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className={portrait ? "object-cover object-[50%_38%]" : "object-cover"} />
      </div>
      <div className="flex flex-1 flex-col items-start p-6 md:p-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[.19em] text-blue-300">{project.category}</p>
        <h3 className="text-2xl font-bold text-white md:text-3xl">{project.title}</h3>
        <p className="mt-3 mb-4 leading-relaxed text-gray-300">{project.description}</p>
        {project.note && <p className="mb-3 text-sm text-gray-400">{project.note}</p>}
        {project.credit && <p className="mb-4 text-sm leading-relaxed text-gray-400">{project.credit}</p>}
        {project.video && <ProjectVideo src={project.video} poster={project.image}
          title={project.title} action={project.action ?? "Watch video"} portrait={portrait} />}
      </div>
    </article>
  );
}
