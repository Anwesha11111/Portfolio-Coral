import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { CoralCategory } from "@/data/projects";
import * as THREE from "three";

// Color map matching coral palette
const colorMap: Record<CoralCategory, string> = {
  systems: "#0099ff",
  web: "#e6559f",
  research: "#e6a800",
  embedded: "#33b366",
  ai: "#9966cc",
  bonus: "#e6622e",
};

function CPUModel({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.5; });
  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[1, 0.15, 1]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Pins */}
      {[-0.35, 0, 0.35].map((x) =>
        [-0.35, 0, 0.35].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.12, z]}>
            <boxGeometry args={[0.08, 0.08, 0.08]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
          </mesh>
        ))
      )}
    </group>
  );
}

function GlobeModel({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.4; });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.6, 1]} />
      <meshStandardMaterial color={color} wireframe transparent opacity={0.8} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function DiamondModel({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.6; ref.current.rotation.x += delta * 0.2; });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.4} />
    </mesh>
  );
}

function CircuitModel({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => { ref.current.rotation.z += delta * 0.3; });
  return (
    <group ref={ref}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.08, 6]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <torusGeometry args={[0.3, 0.03, 8, 6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function BrainModel({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.35; });
  return (
    <mesh ref={ref}>
      <dodecahedronGeometry args={[0.55, 1]} />
      <meshStandardMaterial color={color} wireframe={false} metalness={0.5} roughness={0.4} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function TreasureModel({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.5; });
  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[0.8, 0.5, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[0.8, 0.2, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.15} emissive={color} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

const modelMap: Record<CoralCategory, React.FC<{ color: string }>> = {
  systems: CPUModel,
  web: GlobeModel,
  research: DiamondModel,
  embedded: CircuitModel,
  ai: BrainModel,
  bonus: TreasureModel,
};

interface ProjectModel3DProps {
  category: CoralCategory;
}

const ProjectModel3D = ({ category }: ProjectModel3DProps) => {
  const color = colorMap[category];
  const Model = modelMap[category];

  return (
    <div className="w-full h-24 rounded-md overflow-hidden mb-3" style={{ background: "transparent" }}>
      <Canvas camera={{ position: [0, 0.5, 2.2], fov: 40 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[2, 2, 2]} intensity={1} color={color} />
        <pointLight position={[-2, -1, 1]} intensity={0.5} color="#ffffff" />
        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
          <Model color={color} />
        </Float>
      </Canvas>
    </div>
  );
};

export default ProjectModel3D;
