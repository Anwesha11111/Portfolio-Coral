import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Creature {
  id: number;
  type: "fish" | "jellyfish" | "whale" | "turtle" | "seahorse";
  y: number;
  startX: number;
  direction: 1 | -1;
  speed: number;
  size: number;
  delay: number;
}

const CREATURE_EMOJI: Record<string, string> = {
  fish: "🐠",
  jellyfish: "🪼",
  whale: "🐋",
  turtle: "🐢",
  seahorse: "🦑",
};

const SeaCreatures = () => {
  const [creatures, setCreatures] = useState<Creature[]>([]);

  useEffect(() => {
    let id = 0;
    const spawn = () => {
      const types: Creature["type"][] = ["fish", "jellyfish", "whale", "turtle", "seahorse"];
      const type = types[Math.floor(Math.random() * types.length)];
      const direction: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const isWhale = type === "whale";

      const newCreature: Creature = {
        id: id++,
        type,
        y: 200 + Math.random() * (document.documentElement.scrollHeight - 400),
        startX: direction === 1 ? -100 : window.innerWidth + 100,
        direction,
        speed: isWhale ? 25 + Math.random() * 10 : 10 + Math.random() * 15,
        size: isWhale ? 3 : 1 + Math.random() * 1.5,
        delay: 0,
      };

      setCreatures((prev) => {
        // Keep max 8 creatures
        const filtered = prev.length >= 8 ? prev.slice(1) : prev;
        return [...filtered, newCreature];
      });
    };

    // Spawn initially
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawn(), i * 1500);
    }

    const interval = setInterval(spawn, 4000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {creatures.map((c) => {
        const endX = c.direction === 1 ? window.innerWidth + 150 : -150;
        const duration = c.speed;
        const wobbleY = c.type === "jellyfish" ? 30 : c.type === "whale" ? 10 : 20;

        return (
          <motion.div
            key={c.id}
            initial={{
              x: c.startX,
              y: c.y,
              opacity: 0,
            }}
            animate={{
              x: endX,
              y: [c.y, c.y - wobbleY, c.y + wobbleY, c.y],
              opacity: [0, 0.6, 0.6, 0.6, 0],
            }}
            transition={{
              x: { duration, ease: "linear" },
              y: { duration: duration * 0.8, ease: "easeInOut", repeat: 0 },
              opacity: { duration, times: [0, 0.05, 0.5, 0.95, 1] },
            }}
            onAnimationComplete={() => {
              setCreatures((prev) => prev.filter((cr) => cr.id !== c.id));
            }}
            style={{
              position: "absolute",
              fontSize: `${c.size}rem`,
              transform: c.direction === -1 ? "scaleX(-1)" : undefined,
              filter: c.type === "jellyfish"
                ? "drop-shadow(0 0 8px hsl(270, 70%, 60%))"
                : c.type === "whale"
                ? "drop-shadow(0 0 12px hsl(200, 60%, 40%))"
                : "drop-shadow(0 0 4px hsl(195, 100%, 50%))",
            }}
          >
            {CREATURE_EMOJI[c.type]}
          </motion.div>
        );
      })}
    </div>
  );
};

export default SeaCreatures;
