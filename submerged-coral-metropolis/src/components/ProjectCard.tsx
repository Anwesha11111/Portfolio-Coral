import { motion } from "framer-motion";
import type { Project, CoralCategory } from "@/data/projects";
import { ExternalLink, Github } from "lucide-react";
import { playSonarPing, playBubblePop } from "@/lib/sounds";
import ProjectModel3D from "./ProjectModel3D";

const glowClass: Record<CoralCategory, string> = {
  systems: "coral-glow-systems",
  web: "coral-glow-web",
  research: "coral-glow-research",
  embedded: "coral-glow-embedded",
  ai: "coral-glow-ai",
  bonus: "coral-glow-bonus",
};

const textClass: Record<CoralCategory, string> = {
  systems: "text-coral-systems",
  web: "text-coral-web",
  research: "text-coral-research",
  embedded: "text-coral-embedded",
  ai: "text-coral-ai",
  bonus: "text-coral-bonus",
};

const bgClass: Record<CoralCategory, string> = {
  systems: "bg-coral-systems",
  web: "bg-coral-web",
  research: "bg-coral-research",
  embedded: "bg-coral-embedded",
  ai: "bg-coral-ai",
  bonus: "bg-coral-bonus",
};

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -5 }}
      onHoverStart={() => playSonarPing()}
      onClick={() => { playBubblePop(); onClick(); }}
      className={`relative cursor-none border rounded-lg p-5 backdrop-blur-md bg-card/60 ${glowClass[project.category]} transition-shadow duration-500 group`}
    >
      {/* Bloom effect on hover */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 god-ray" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-2">
          <span className="text-2xl">{project.icon}</span>
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} onClick={(e) => e.stopPropagation()} className="opacity-50 hover:opacity-100 transition-opacity text-foreground">
                <Github size={16} />
              </a>
            )}
            {project.demo && (
              <a href={project.demo} onClick={(e) => e.stopPropagation()} className="opacity-50 hover:opacity-100 transition-opacity text-foreground">
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <ProjectModel3D category={project.category} />

        <h3 className={`font-display text-sm font-bold mb-2 ${textClass[project.category]}`}>
          {project.title}
        </h3>
        <p className="text-muted-foreground text-xs leading-relaxed mb-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className={`text-[10px] font-medium px-2 py-0.5 rounded-full border border-current/20 ${bgClass[project.category]} ${textClass[project.category]}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
