import { projects } from "@/data/projects";
import Container from "../ui/Container";
import Section from "../ui/Section";
import Heading from "../ui/Heading";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const groups = [
    { id: "film", title: "Film & 3D", label: "01 / Selected work" },
    { id: "studio", title: "B-Rainy Studio", label: "02 / Product demos" },
  ] as const;
  return (
    <Section id="projects" className="bg-[#090c12] text-white">
      <Container>
        <Heading subtitle="Featured Work" title="Selected Projects" />
        {groups.map(group => <section key={group.id} aria-labelledby={"group-" + group.id} className="mb-14">
          <p className="text-xs uppercase tracking-[.23em] text-blue-300">{group.label}</p>
          <h3 id={"group-" + group.id} className="mb-5 text-2xl font-semibold text-white">{group.title}</h3>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.filter(p => p.group === group.id).map(project => <ProjectCard key={project.title} project={project} />)}
          </div>
        </section>)}
      </Container>
    </Section>
  );
}
