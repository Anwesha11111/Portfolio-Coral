import { motion } from "framer-motion";
import type { CoralCategory, CoralInfo, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const textClass: Record<CoralCategory, string> = {
  systems: "text-coral-systems",
  web: "text-coral-web",
  research: "text-coral-research",
  embedded: "text-coral-embedded",
  ai: "text-coral-ai",
  bonus: "text-coral-bonus",
};

const borderClass: Record<CoralCategory, string> = {
  systems: "border-l-[hsl(200,100%,55%)]",
  web: "border-l-[hsl(330,80%,65%)]",
  research: "border-l-[hsl(45,100%,55%)]",
  embedded: "border-l-[hsl(150,60%,45%)]",
  ai: "border-l-[hsl(270,70%,60%)]",
  bonus: "border-l-[hsl(15,90%,55%)]",
};

interface CoralSectionProps {
  coral: CoralInfo;
  projects: Project[];
  onProjectClick: (p: Project) => void;
  index: number;
}

const CoralSection = ({ coral, projects, onProjectClick, index }: CoralSectionProps) => {
  return (
    <motion.section
      id={`coral-${coral.id}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="mb-20 scroll-mt-8"
    >
      <motion.div
        initial={{ x: -30, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-4 mb-8 pl-4 border-l-2 ${borderClass[coral.id]}`}
        style={{
          borderLeftColor: `var(--coral-${coral.id})`,
        }}
      >
        <span className="text-3xl animate-sway inline-block">{coral.icon}</span>
        <div>
          <h2 className={`font-display text-xl font-bold ${textClass[coral.id]}`}>
            {coral.name}
          </h2>
          <p className="text-muted-foreground text-sm">{coral.tagline}</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onClick={() => onProjectClick(p)} />
        ))}
      </div>
    </motion.section>
  );
};

export default CoralSection;
