import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import CausticOverlay from "@/components/CausticOverlay";
import BubbleCanvas from "@/components/BubbleCanvas";
import MermaidCursor from "@/components/MermaidCursor";
import CoralSection from "@/components/CoralSection";
import ProjectModal from "@/components/ProjectModal";
import DepthIndicator from "@/components/DepthIndicator";
import EndlessRunnerGame from "@/components/EndlessRunnerGame";
import SeaCreatures from "@/components/SeaCreatures";
import CoralWebShortcuts from "@/components/CoralWebShortcuts";
import { corals, projects, type Project } from "@/data/projects";

const Index = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const [bonusUnlocked, setBonusUnlocked] = useState(false);

  const mainCorals = corals.filter((c) => c.id !== "bonus");
  const bonusCoral = corals.find((c) => c.id === "bonus")!;
  const bonusProjects = projects.filter((p) => p.category === "bonus");

  const handleUnlock = useCallback(() => {
    setBonusUnlocked(true);
  }, []);

  return (
    <div className="min-h-screen seafloor-gradient relative cursor-none">
      <CausticOverlay />
      <BubbleCanvas />
      <MermaidCursor />
      <DepthIndicator />
      <SeaCreatures />
      <CoralWebShortcuts corals={corals} />

      {/* God rays from top */}
      <div className="fixed top-0 left-0 right-0 h-[40vh] god-ray z-0 pointer-events-none" />

      {/* Hero */}
      <header className="relative z-30 pt-24 pb-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-4xl md:text-6xl font-black text-foreground mb-4 tracking-tight">
            <span className="text-primary animate-pulse-glow inline-block">Submerged</span>{" "}
            Coral Metropolis
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Dive through the reef. Each coral holds a world of projects — 
            systems, web, research, embedded, and AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 flex flex-col items-center gap-2 text-primary/50"
        >
          <span className="text-xs font-display tracking-widest uppercase">Dive deeper</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-lg"
          >
            ↓
          </motion.div>
        </motion.div>
      </header>

      {/* Main Coral Sections */}
      <main className="relative z-30 max-w-4xl mx-auto px-6 pb-16">
        {mainCorals.map((coral, i) => (
          <CoralSection
            key={coral.id}
            coral={coral}
            projects={projects.filter((p) => p.category === coral.id)}
            onProjectClick={setSelected}
            index={i}
          />
        ))}

        {/* Treasure Reef */}
        <motion.section
          id="coral-bonus"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 scroll-mt-8"
        >
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-8 pl-4 border-l-2"
            style={{ borderLeftColor: "hsl(15, 90%, 55%)" }}
          >
            <span className="text-3xl animate-sway inline-block">{bonusCoral.icon}</span>
            <div>
              <h2 className="font-display text-xl font-bold text-coral-bonus">{bonusCoral.name}</h2>
              <p className="text-muted-foreground text-sm">
                {bonusUnlocked ? "Unlocked! Explore the treasure." : "Play to unlock hidden projects!"}
              </p>
            </div>
          </motion.div>

          {!bonusUnlocked && <EndlessRunnerGame onUnlock={handleUnlock} />}

          {bonusUnlocked && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {bonusProjects.map((p) => (
                <CoralSection
                  key={p.id}
                  coral={bonusCoral}
                  projects={[p]}
                  onProjectClick={setSelected}
                  index={0}
                />
              ))}
            </motion.div>
          )}
        </motion.section>

        {/* Abyss bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center py-20"
        >
          <p className="font-display text-sm text-muted-foreground/40 tracking-widest uppercase">
            — You've reached the abyss —
          </p>
          <p className="text-muted-foreground/30 text-xs mt-2">360m deep</p>
        </motion.div>
      </main>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default Index;
