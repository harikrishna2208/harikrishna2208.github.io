import { projects } from "../../content";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => (
    <Section
        id="projects"
        eyebrow="04 / Selected projects"
        title="Problems I have solved, and how"
        intro="Case studies of the systems I have built. Employer work is described at a high level, with no customer or proprietary detail."
    >
        <ul className="space-y-6">
            {projects.map((project, index) => (
                <Reveal as="li" key={project.id}>
                    <ProjectCard project={project} index={index} defaultOpen={index === 0} />
                </Reveal>
            ))}
        </ul>
    </Section>
);
