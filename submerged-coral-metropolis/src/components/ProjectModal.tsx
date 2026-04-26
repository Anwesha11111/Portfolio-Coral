import { motion, AnimatePresence } from "framer-motion";
import type { Project, CoralCategory } from "@/data/projects";
import { X, ExternalLink, Github } from "lucide-react";

const textClass: Record<CoralCategory, string> = {
  systems: "text-coral-systems",
  web: "text-coral-web",
  research: "text-coral-research",
  embedded: "text-coral-embedded",
  ai: "text-coral-ai",
  bonus: "text-coral-bonus",
};

const glowClass: Record<CoralCategory, string> = {
  systems: "coral-glow-systems",
  web: "coral-glow-web",
  research: "coral-glow-research",
  embedded: "coral-glow-embedded",
  ai: "coral-glow-ai",
  bonus: "coral-glow-bonus",
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90vw] max-w-2xl max-h-[85vh] overflow-y-auto border rounded-xl p-8 bg-card/90 backdrop-blur-xl ${glowClass[project.category]}`}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors cursor-none"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl">{project.icon}</span>
              <div>
                <h2 className={`font-display text-xl font-bold ${textClass[project.category]}`}>
                  {project.title}
                </h2>
                <p className="text-muted-foreground text-sm capitalize">{project.category}</p>
              </div>
            </div>

            <p className="text-foreground/80 leading-relaxed mb-6">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className={`text-xs font-semibold px-3 py-1 rounded-full border border-current/20 ${textClass[project.category]}`}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {project.github && (
                <a
                  href={project.github}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-all hover:scale-105 ${textClass[project.category]} border-current/30 cursor-none`}
                >
                  <Github size={16} /> GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-semibold transition-all hover:scale-105 ${textClass[project.category]} border-current/30 cursor-none`}
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
