export type CoralCategory =
  | "systems"
  | "web"
  | "research"
  | "embedded"
  | "ai"
  | "bonus";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  demo?: string;
  category: CoralCategory;
  icon: string;
}

export interface CoralInfo {
  id: CoralCategory;
  name: string;
  tagline: string;
  icon: string;
}

export const corals: CoralInfo[] = [
  { id: "systems", name: "Systems Coral", tagline: "Low-level & OS", icon: "⚡" },
  { id: "web", name: "Web Coral", tagline: "Full-stack apps", icon: "🌊" },
  { id: "research", name: "Research Coral", tagline: "Academic & FPGA", icon: "💎" },
  { id: "embedded", name: "Embedded Coral", tagline: "IoT & Hardware", icon: "🔧" },
  { id: "ai", name: "AI/ML Coral", tagline: "Intelligence", icon: "🧠" },
  { id: "bonus", name: "Treasure Reef", tagline: "Bonus projects", icon: "🏴‍☠️" },
];

export const projects: Project[] = [
  {
    id: "file-metadata-indexer",
    title: "File Metadata Indexer",
    description: "High-performance file system crawler with parallel metadata extraction and indexed search.",
    longDescription: "A systems-level file metadata indexer that crawls file systems in parallel, extracts metadata (size, type, timestamps, hashes), and builds a searchable index. Supports regex queries, duplicate detection, and real-time monitoring.",
    tech: ["C++", "POSIX", "SQLite", "Multithreading"],
    github: "#",
    category: "systems",
    icon: "📁",
  },
  {
    id: "quantum-scheduler",
    title: "Quantum Scheduler Simulator",
    description: "Simulates quantum-inspired task scheduling algorithms for multi-core processors.",
    longDescription: "A CPU scheduler simulator implementing quantum-inspired optimization algorithms. Benchmarks against traditional round-robin, priority, and CFS schedulers with visual Gantt chart output and latency analysis.",
    tech: ["Rust", "WebAssembly", "D3.js"],
    github: "#",
    demo: "#",
    category: "systems",
    icon: "⚛️",
  },
  {
    id: "mall-navigation",
    title: "Mall Navigation",
    description: "Indoor navigation app with real-time pathfinding and AR wayfinding for shopping malls.",
    longDescription: "A full-stack indoor navigation platform using BLE beacons for positioning, A* pathfinding for route planning, and AR overlays for turn-by-turn guidance inside large shopping complexes.",
    tech: ["React Native", "Node.js", "PostgreSQL", "AR.js"],
    github: "#",
    demo: "#",
    category: "web",
    icon: "🗺️",
  },
  {
    id: "flan-t5-chatbot",
    title: "FLAN-T5 Chatbot",
    description: "Conversational AI chatbot fine-tuned on FLAN-T5 with RAG for domain-specific Q&A.",
    longDescription: "An intelligent chatbot built on Google's FLAN-T5 model, enhanced with Retrieval-Augmented Generation (RAG) for accurate domain-specific responses. Features conversation memory, context windowing, and streaming responses.",
    tech: ["Python", "HuggingFace", "FAISS", "FastAPI", "React"],
    github: "#",
    demo: "#",
    category: "web",
    icon: "💬",
  },
  {
    id: "dynamic-slot-management",
    title: "Dynamic Slot Management",
    description: "Research on dynamic resource allocation in reconfigurable computing architectures.",
    longDescription: "Published research on dynamic slot management for partially reconfigurable FPGAs. Proposes a novel defragmentation algorithm that reduces reconfiguration latency by 40% while maintaining real-time constraints.",
    tech: ["VHDL", "Vivado", "Python", "LaTeX"],
    github: "#",
    category: "research",
    icon: "📊",
  },
  {
    id: "fpga-neural-accelerator",
    title: "FPGA Neural Accelerator",
    description: "Custom neural network accelerator on FPGA achieving 10x inference speedup over CPU.",
    longDescription: "A hardware neural network accelerator implemented on Xilinx Zynq FPGA. Features custom MAC units, weight quantization (INT8), and DMA-based data flow. Achieves 10x speedup on CNN inference versus ARM Cortex-A9.",
    tech: ["SystemVerilog", "Vivado HLS", "Python", "ZYNQ"],
    github: "#",
    category: "research",
    icon: "🔬",
  },
  {
    id: "tribogen-iot",
    title: "TriboGen IoT",
    description: "Self-powered IoT sensor node using triboelectric nanogenerator for energy harvesting.",
    longDescription: "An energy-harvesting IoT platform powered by triboelectric nanogenerators (TENGs). The sensor node monitors environmental conditions and transmits data via LoRa, powered entirely by mechanical vibrations.",
    tech: ["STM32", "LoRa", "KiCad", "FreeRTOS"],
    github: "#",
    category: "embedded",
    icon: "🔋",
  },
  {
    id: "smart-greenhouse",
    title: "Smart Greenhouse Controller",
    description: "Automated greenhouse with sensor fusion, PID control, and mobile dashboard.",
    longDescription: "An embedded greenhouse automation system using sensor fusion (temperature, humidity, soil moisture, light) with PID control loops for climate management. Features a React Native dashboard and OTA firmware updates.",
    tech: ["ESP32", "MQTT", "React Native", "InfluxDB"],
    github: "#",
    demo: "#",
    category: "embedded",
    icon: "🌱",
  },
  {
    id: "ai-code-debugger",
    title: "AI Code Debugger Agent",
    description: "Autonomous AI agent that reads, understands, and fixes buggy code using LLM reasoning.",
    longDescription: "An autonomous debugging agent powered by GPT-4 that analyzes code, identifies bugs through multi-step reasoning, generates fixes, and validates them with test execution. Supports Python, JS, and Rust.",
    tech: ["Python", "LangChain", "GPT-4", "Docker", "AST"],
    github: "#",
    demo: "#",
    category: "ai",
    icon: "🤖",
  },
  {
    id: "graphql-nexus",
    title: "GraphQL Nexus",
    description: "AI-powered GraphQL API generator that infers schemas from natural language descriptions.",
    longDescription: "A tool that generates production-ready GraphQL APIs from natural language descriptions. Uses LLMs to infer types, resolvers, and relationships, then scaffolds a complete server with authentication and pagination.",
    tech: ["TypeScript", "GraphQL", "Prisma", "OpenAI"],
    github: "#",
    demo: "#",
    category: "ai",
    icon: "🕸️",
  },
  {
    id: "reconfigurable-cpu",
    title: "Reconfigurable CPU",
    description: "A custom CPU with runtime-reconfigurable instruction set for adaptive computing.",
    longDescription: "A soft-core CPU implemented on FPGA with a runtime-reconfigurable instruction set architecture. Custom instructions can be loaded dynamically to accelerate specific workloads (crypto, DSP, ML) without full recompilation.",
    tech: ["SystemVerilog", "RISC-V", "Vivado", "Python"],
    github: "#",
    category: "bonus",
    icon: "🏗️",
  },
  {
    id: "subway-surfer-clone",
    title: "Endless Runner Game",
    description: "Subway Surfer-inspired endless runner with procedural obstacle generation.",
    longDescription: "A browser-based endless runner game with procedural level generation, physics-based movement, and progressive difficulty scaling. Features leaderboards, power-ups, and custom character skins.",
    tech: ["Three.js", "Cannon.js", "TypeScript"],
    github: "#",
    demo: "#",
    category: "bonus",
    icon: "🏃",
  },
];
