import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playBubblePop, playSonarPing } from "@/lib/sounds";

interface Obstacle {
  id: number;
  lane: number;
  z: number;
  type: "coral" | "rock" | "jellyfish";
}

interface Collectible {
  id: number;
  lane: number;
  z: number;
  collected: boolean;
}

type PowerUpType = "speed" | "shield" | "magnet";

interface PowerUp {
  id: number;
  lane: number;
  z: number;
  type: PowerUpType;
  collected: boolean;
}

const LANE_WIDTH = 80;
const LANES = [-LANE_WIDTH, 0, LANE_WIDTH];
const GAME_HEIGHT = 500;
const PLAYER_Y = GAME_HEIGHT - 70;
const WINNING_SCORE = 500;

const POWERUP_DURATION = 180; // frames (~3 sec)
const POWERUP_EMOJI: Record<PowerUpType, string> = { speed: "⚡", shield: "🛡️", magnet: "🧲" };
const POWERUP_COLOR: Record<PowerUpType, string> = { speed: "text-accent", shield: "text-primary", magnet: "text-secondary" };

const EndlessRunnerGame = ({ onUnlock }: { onUnlock: () => void }) => {
  const [gameState, setGameState] = useState<"idle" | "playing" | "dead" | "won">("idle");
  const [score, setScore] = useState(0);
  const [playerLane, setPlayerLane] = useState(1);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [collectibles, setCollectibles] = useState<Collectible[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [pearls, setPearls] = useState(0);
  const [activePower, setActivePower] = useState<PowerUpType | null>(null);
  const [powerTimer, setPowerTimer] = useState(0);

  const speedRef = useRef(3);
  const idRef = useRef(0);
  const gameLoopRef = useRef<number>();
  const scoreRef = useRef(0);
  const pearlsRef = useRef(0);
  const playerLaneRef = useRef(1);
  const activePowerRef = useRef<PowerUpType | null>(null);
  const powerTimerRef = useRef(0);

  // Keep refs synced
  useEffect(() => { playerLaneRef.current = playerLane; }, [playerLane]);

  const startGame = useCallback(() => {
    setGameState("playing");
    setScore(0);
    setPearls(0);
    setPlayerLane(1);
    setObstacles([]);
    setCollectibles([]);
    setPowerUps([]);
    setActivePower(null);
    setPowerTimer(0);
    speedRef.current = 3;
    idRef.current = 0;
    scoreRef.current = 0;
    pearlsRef.current = 0;
    playerLaneRef.current = 1;
    activePowerRef.current = null;
    powerTimerRef.current = 0;
  }, []);

  useEffect(() => {
    if (gameState !== "playing") return;

    const gameLoop = () => {
      const isSpeed = activePowerRef.current === "speed";
      const isMagnet = activePowerRef.current === "magnet";
      const baseSpeed = 3 + scoreRef.current * 0.005;
      speedRef.current = isSpeed ? baseSpeed * 1.6 : baseSpeed;

      // Power-up timer
      if (activePowerRef.current) {
        powerTimerRef.current -= 1;
        setPowerTimer(powerTimerRef.current);
        if (powerTimerRef.current <= 0) {
          activePowerRef.current = null;
          setActivePower(null);
        }
      }

      // Spawn & move obstacles
      setObstacles((prev) => {
        let updated = prev.map((o) => ({ ...o, z: o.z + speedRef.current }));
        updated = updated.filter((o) => o.z < GAME_HEIGHT + 50);
        const minZ = updated.length > 0 ? Math.min(...updated.map((o) => o.z)) : -100;
        if (minZ > -100) {
          const lane = Math.floor(Math.random() * 3);
          const secondLane = Math.random() > 0.6 ? (lane + 1 + Math.floor(Math.random() * 2)) % 3 : -1;
          updated.push({ id: idRef.current++, lane, z: -40, type: ["coral", "rock", "jellyfish"][Math.floor(Math.random() * 3)] as Obstacle["type"] });
          if (secondLane >= 0) updated.push({ id: idRef.current++, lane: secondLane, z: -40, type: "rock" });
        }
        return updated;
      });

      // Spawn & move collectibles
      setCollectibles((prev) => {
        let updated = prev.map((c) => {
          const newC = { ...c, z: c.z + speedRef.current };
          // Magnet: attract pearls toward player lane
          if (isMagnet && !c.collected) {
            const playerX = LANES[playerLaneRef.current];
            const pearlX = LANES[c.lane];
            if (pearlX < playerX && c.lane < 2) newC.lane = c.lane + 1;
            else if (pearlX > playerX && c.lane > 0) newC.lane = c.lane - 1;
          }
          return newC;
        });
        updated = updated.filter((c) => c.z < GAME_HEIGHT + 50 && !c.collected);
        const minZ = updated.length > 0 ? Math.min(...updated.map((c) => c.z)) : -100;
        if (minZ > -50 && Math.random() > 0.5) {
          updated.push({ id: idRef.current++, lane: Math.floor(Math.random() * 3), z: -30, collected: false });
        }
        return updated;
      });

      // Spawn & move power-ups
      setPowerUps((prev) => {
        let updated = prev.map((p) => ({ ...p, z: p.z + speedRef.current }));
        updated = updated.filter((p) => p.z < GAME_HEIGHT + 50 && !p.collected);
        if (Math.random() < 0.003 && updated.length < 2) {
          const types: PowerUpType[] = ["speed", "shield", "magnet"];
          updated.push({
            id: idRef.current++,
            lane: Math.floor(Math.random() * 3),
            z: -30,
            type: types[Math.floor(Math.random() * types.length)],
            collected: false,
          });
        }
        return updated;
      });

      scoreRef.current += 1;
      setScore(scoreRef.current);

      if (scoreRef.current >= WINNING_SCORE) {
        setGameState("won");
        onUnlock();
        return;
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => { if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current); };
  }, [gameState, onUnlock]);

  // Collision detection
  useEffect(() => {
    if (gameState !== "playing") return;
    const isShield = activePowerRef.current === "shield";

    for (const obs of obstacles) {
      if (obs.lane === playerLane && obs.z > PLAYER_Y - 25 && obs.z < PLAYER_Y + 15) {
        if (isShield) {
          // Shield breaks on hit
          activePowerRef.current = null;
          setActivePower(null);
          powerTimerRef.current = 0;
          setPowerTimer(0);
          // Remove the obstacle
          setObstacles((prev) => prev.filter((o) => o.id !== obs.id));
          playSonarPing();
        } else {
          setGameState("dead");
        }
        return;
      }
    }

    for (const col of collectibles) {
      if (!col.collected && col.lane === playerLane && col.z > PLAYER_Y - 20 && col.z < PLAYER_Y + 15) {
        col.collected = true;
        pearlsRef.current += 1;
        setPearls(pearlsRef.current);
        playBubblePop();
      }
    }

    for (const pu of powerUps) {
      if (!pu.collected && pu.lane === playerLane && pu.z > PLAYER_Y - 20 && pu.z < PLAYER_Y + 15) {
        pu.collected = true;
        activePowerRef.current = pu.type;
        powerTimerRef.current = POWERUP_DURATION;
        setActivePower(pu.type);
        setPowerTimer(POWERUP_DURATION);
        playSonarPing();
      }
    }
  }, [obstacles, collectibles, powerUps, playerLane, gameState]);

  // Controls
  useEffect(() => {
    if (gameState !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") setPlayerLane((l) => Math.max(0, l - 1));
      if (e.key === "ArrowRight" || e.key === "d") setPlayerLane((l) => Math.min(2, l + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gameState]);

  const touchStart = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (dx > 30) setPlayerLane((l) => Math.min(2, l + 1));
    else if (dx < -30) setPlayerLane((l) => Math.max(0, l - 1));
  };

  const obstacleEmoji: Record<string, string> = { coral: "🪸", rock: "🪨", jellyfish: "🪼" };

  const playerGlow = activePower === "shield" ? "drop-shadow(0 0 8px hsl(195,100%,60%))"
    : activePower === "speed" ? "drop-shadow(0 0 8px hsl(45,100%,60%))"
    : activePower === "magnet" ? "drop-shadow(0 0 8px hsl(330,80%,60%))"
    : "none";

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div
        className="relative overflow-hidden rounded-xl border border-border bg-background/50 backdrop-blur-md cursor-none select-none"
        style={{ height: GAME_HEIGHT }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Lane lines */}
        <div className="absolute inset-0 flex justify-center">
          {[0, 1].map((i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px bg-primary/10" style={{ left: `calc(50% + ${(i - 0.5) * LANE_WIDTH}px)` }} />
          ))}
        </div>

        {/* HUD */}
        <div className="absolute top-3 left-0 right-0 flex justify-between items-center px-4 z-20">
          <span className="font-display text-xs text-primary">DEPTH: {score}m</span>
          <div className="flex items-center gap-2">
            {activePower && (
              <span className={`font-display text-xs ${POWERUP_COLOR[activePower]} animate-pulse-glow`}>
                {POWERUP_EMOJI[activePower]} {Math.ceil(powerTimer / 60)}s
              </span>
            )}
            <span className="font-display text-xs text-coral-bonus">💎 {pearls}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-muted/30 z-20">
          <div className="h-full bg-primary transition-all duration-100" style={{ width: `${Math.min(100, (score / WINNING_SCORE) * 100)}%` }} />
        </div>

        {gameState === "playing" && (
          <>
            {/* Player */}
            <motion.div
              animate={{ x: LANES[playerLane] }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute z-10"
              style={{ bottom: GAME_HEIGHT - PLAYER_Y - 20, left: "calc(50% - 15px)", filter: playerGlow }}
            >
              <div className="text-3xl">🧜‍♀️</div>
              {activePower === "shield" && (
                <div className="absolute -inset-2 rounded-full border-2 border-primary/50 animate-pulse-glow" />
              )}
            </motion.div>

            {/* Obstacles */}
            {obstacles.map((obs) => (
              <div key={obs.id} className="absolute text-2xl z-10" style={{ top: obs.z, left: `calc(50% + ${LANES[obs.lane]}px - 12px)` }}>
                {obstacleEmoji[obs.type]}
              </div>
            ))}

            {/* Collectibles */}
            {collectibles.filter((c) => !c.collected).map((col) => (
              <div key={col.id} className="absolute text-lg z-10 animate-pulse-glow" style={{ top: col.z, left: `calc(50% + ${LANES[col.lane]}px - 8px)` }}>
                💎
              </div>
            ))}

            {/* Power-ups */}
            {powerUps.filter((p) => !p.collected).map((pu) => (
              <motion.div
                key={pu.id}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="absolute text-xl z-10"
                style={{ top: pu.z, left: `calc(50% + ${LANES[pu.lane]}px - 10px)` }}
              >
                {POWERUP_EMOJI[pu.type]}
              </motion.div>
            ))}
          </>
        )}

        {/* Overlays */}
        <AnimatePresence>
          {gameState === "idle" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-background/60 backdrop-blur-sm">
              <p className="font-display text-lg text-coral-bonus mb-2">🏴‍☠️ Treasure Reef Run</p>
              <p className="text-muted-foreground text-xs mb-2 text-center px-8">
                Swim {WINNING_SCORE}m to unlock bonus projects!<br />Use ← → arrows or swipe to dodge.
              </p>
              <div className="flex gap-3 mb-4 text-xs text-muted-foreground">
                <span>⚡ Speed</span>
                <span>🛡️ Shield</span>
                <span>🧲 Magnet</span>
              </div>
              <button onClick={startGame} className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-display text-sm hover:scale-105 transition-transform cursor-none">DIVE IN</button>
            </motion.div>
          )}
          {gameState === "dead" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-background/70 backdrop-blur-sm">
              <p className="font-display text-lg text-destructive mb-1">💀 Wrecked!</p>
              <p className="text-muted-foreground text-xs mb-1">Reached {score}m · {pearls} pearls</p>
              <p className="text-muted-foreground text-[10px] mb-4">Need {WINNING_SCORE}m to unlock</p>
              <button onClick={startGame} className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-display text-sm hover:scale-105 transition-transform cursor-none">TRY AGAIN</button>
            </motion.div>
          )}
          {gameState === "won" && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-background/70 backdrop-blur-sm">
              <p className="font-display text-lg text-accent mb-1">🏆 Treasure Found!</p>
              <p className="text-muted-foreground text-xs mb-4">{pearls} pearls collected</p>
              <p className="text-primary text-sm font-display animate-pulse-glow">Bonus projects unlocked ↓</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EndlessRunnerGame;
