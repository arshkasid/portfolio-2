import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  MessageSquareText,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import * as THREE from "three";

const profile = {
  name: "Arsh Kasid",
  title: "Generative AI Engineer focused on LLM apps, RAG, agents, and AI infrastructure",
  email: "arshkasid046@gmail.com",
  phone: "+91 8527621952",
  location: "Noida, India",
  github: "https://github.com/arshkasid",
  linkedin: "https://linkedin.com/in/arsh-kasid-a799821bb",
  resume: "/arsh-kasid-resume.pdf",
};

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["AI Focus", "ai-focus"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

const stats = [
  ["LLM", "applications"],
  ["RAG", "retrieval workflows"],
  ["AI", "agents and assistants"],
  ["Azure", "OpenAI-ready cloud"],
];

const skillGroups = [
  {
    key: "skill-ai",
    name: "AI Engineering",
    icon: BrainCircuit,
    level: 92,
    items: [
      "OpenAI APIs",
      "Azure OpenAI",
      "Prompt Engineering",
      "LangChain",
      "RAG",
      "AI Agents",
      "NLP",
      "Semantic Search",
      "Vector Databases",
    ],
  },
  {
    key: "skill-backend",
    name: "Web + Backend",
    icon: Layers3,
    level: 88,
    items: ["FastAPI", "Python", "React", "TypeScript", "REST APIs", "JWT Auth", "SQLAlchemy", "Three.js"],
  },
  {
    key: "skill-cloud",
    name: "Cloud + DevOps",
    icon: Cloud,
    level: 90,
    items: ["Azure", "Azure DevOps", "Terraform", "Bicep", "Docker", "GitHub Actions", "Azure Monitor"],
  },
  {
    key: "skill-data",
    name: "Data + Tools",
    icon: Database,
    level: 82,
    items: ["SQLite", "MySQL", "Pandas", "NumPy", "PowerShell", "Git", "Streamlit"],
  },
];

const coreAreas = [
  "LLM Product Engineering",
  "RAG Pipelines",
  "AI Agent Workflows",
  "Prompt Systems",
  "OpenAI API Integrations",
  "Azure AI Deployments",
  "FastAPI AI Backends",
  "Human-Centered AI UX",
];

const aiCapabilities = [
  {
    title: "LLM Application Development",
    body:
      "Designing chat, advisor, summarization, captioning, and classification flows with OpenAI-compatible APIs, guardrails, and product-ready UX.",
  },
  {
    title: "RAG and Semantic Search",
    body:
      "Structuring retrieval workflows with chunking, embeddings, context assembly, and answer generation for knowledge-heavy AI products.",
  },
  {
    title: "AI Backend Engineering",
    body:
      "Building FastAPI services with auth, persistence, media uploads, modular routes, environment config, and clean API contracts for AI features.",
  },
  {
    title: "Cloud AI Delivery",
    body:
      "Deploying and monitoring AI-backed systems with Azure, CI/CD, Docker, infrastructure as code, telemetry, and repeatable release workflows.",
  },
];

const projects = [
  {
    name: "WildLens",
    headline: "LLM-powered Wildlife Intelligence Platform",
    stack: ["OpenAI APIs", "RAG-style Advisor", "FastAPI", "React", "TypeScript", "Three.js", "JWT"],
    detail:
      "A full-stack AI product with species identification, caption generation, field advisor chat, trend summaries, gear tag suggestions, trip planning, protected profiles, media uploads, and community workflows.",
    accent: "01",
  },
  {
    name: "Awaas",
    headline: "Workflow Automation Platform",
    stack: ["PHP", "MySQL", "Workflow Logic", "Database Design"],
    detail:
      "Digitized housing assignment for 500+ police personnel, reducing paperwork and improving assignment accuracy by 90%.",
    accent: "02",
  },
  {
    name: "Armoury Management",
    headline: "Operational Intelligence Dashboard",
    stack: ["PHP", "MySQL", "Dashboard", "Inventory Analytics"],
    detail:
      "Modernized tracking for 200+ inventory items with a real-time dashboard, reducing daily record work by 50% and improving accuracy by 85%.",
    accent: "03",
  },
  {
    name: "IIM Lucknow Store",
    headline: "Product and Order Management Platform",
    stack: ["React", "PHP", "MySQL", "Admin Panel", "Workflow UX"],
    detail:
      "Built a store for 1000+ users with product management, order tracking, and admin workflows.",
    accent: "04",
  },
];

const experience = [
  {
    role: "DevOps Engineer",
    org: "HCL Tech",
    period: "Sep 2025 - Present",
    body:
      "Engineered Azure DevOps YAML CI/CD pipelines, automated repeatable Terraform and Bicep infrastructure, and configured Azure Monitor dashboards that translate directly to production AI deployment reliability.",
  },
  {
    role: "Cloud Engineering Intern",
    org: "Coforge",
    period: "Feb 2025 - May 2025",
    body:
      "Provisioned Azure Virtual Networks and App Services, wrote PowerShell automation that cut setup time from 2 days to 4 hours, and supported cloud deployment patterns useful for AI-backed APIs.",
  },
  {
    role: "ASE Intern",
    org: "Accenture",
    period: "May 2024 - Jul 2024",
    body:
      "Built SAP MM workflows and ABAP validation automation that improved data access speed and reduced manual verification effort.",
  },
  {
    role: "SDC Intern",
    org: "Manipal University Jaipur",
    period: "2024",
    body:
      "Architected a PHP and MySQL project allocation platform supporting 20,000+ students with automated mentor matching and approvals.",
  },
];

const achievements = [
  ["achievement-deans", "Dean's List", "Top performer in semesters 3-6"],
  ["achievement-ieee", "IEEE Coding Relay", "1st place among 50+ participants"],
  ["achievement-hackx", "MUJ HackX", "Top 4 out of 180+ teams"],
];

const certifications = [
  ["cert-devops", "Microsoft Certified: DevOps Engineer Expert", "Advanced Azure DevOps, CI/CD, release, and cloud delivery credibility."],
  ["cert-admin", "Microsoft Certified: Azure Administrator Associate", "Hands-on Azure infrastructure, monitoring, networking, and operations foundation."],
  ["cert-fundamentals", "Microsoft Certified: Azure Fundamentals", "Cloud fundamentals and Azure platform literacy."],
  ["cert-aws", "AWS Academy Cloud Foundations", "Cross-cloud basics for compute, storage, networking, and deployment concepts."],
  ["cert-oracle", "Oracle Cloud Foundations", "Cloud platform fundamentals beyond Azure and AWS."],
  ["cert-nptel", "NPTEL Algorithms", "Core computer science and algorithmic problem-solving base."],
];

const guideTopics = {
  home: {
    command: "cat profile.md",
    title: "Profile",
    body:
      "Arsh Kasid is a Generative AI, Cloud, and DevOps engineer with hands-on work across LLM applications, FastAPI backends, React interfaces, Azure infrastructure, CI/CD, and deployment workflows.",
    facts: ["Email: arshkasid046@gmail.com", "Location: Noida, India", "Focus: GenAI apps + cloud delivery"],
  },
  about: {
    command: "cat summary.txt",
    title: "Summary",
    body:
      "Hands-on experience building LLM applications, full-stack AI products, Azure infrastructure, CI/CD pipelines, and deployment workflows using Python, FastAPI, React, TypeScript, Azure DevOps, Terraform, Docker, SQL, and OpenAI API integrations.",
    facts: ["Phone: +91 8527621952", "GitHub: arshkasid", "LinkedIn: arsh-kasid-a799821bb"],
  },
  "ai-focus": {
    command: "ls ai_capabilities/",
    title: "AI Capabilities",
    body:
      "Relevant AI work includes OpenAI APIs, Azure OpenAI, prompt engineering, LangChain, RAG, AI agents, NLP, transformers, semantic search, vector databases, and product-facing LLM applications.",
    facts: ["LLM apps", "RAG workflows", "FastAPI AI backends", "Azure-ready deployment"],
  },
  skills: {
    command: "cat skills.json",
    title: "Technical Stack",
    body:
      "AI and ML skills include OpenAI APIs, Azure OpenAI, prompt engineering, LangChain, RAG, agents, NLP, transformers, semantic search, vector databases, and LLM applications. Engineering stack includes Python, FastAPI, React, TypeScript, SQLAlchemy, JWT, Azure, Terraform, Docker, and GitHub Actions.",
    facts: ["OpenAI APIs", "Azure OpenAI", "LangChain", "RAG", "Agents", "FastAPI", "React", "Azure DevOps"],
  },
  projects: {
    command: "ls projects/",
    title: "Projects",
    body:
      "Projects include WildLens, Awaas, Armoury Management, and IIM Lucknow Store. WildLens is the main AI project with species identification, caption generation, field advisor chat, trend summaries, and gear tag suggestions using OpenAI-compatible APIs.",
    facts: ["WildLens: React + FastAPI + OpenAI APIs", "Awaas: 500+ police personnel", "IIM Lucknow Store: 1000+ users"],
  },
  experience: {
    command: "cat experience.log",
    title: "Experience",
    body:
      "Professional experience includes DevOps Engineer at HCL Tech, Cloud Engineering Intern at Coforge, ASE Intern at Accenture, and SDC Intern at Manipal University Jaipur.",
    facts: ["HCL Tech: Sep 2025 - Present", "Coforge: Feb 2025 - May 2025", "Accenture: May 2024 - Jul 2024"],
  },
  education: {
    command: "cat education.json",
    title: "Education",
    body:
      "B.Tech in Computer Science and Engineering from Manipal University Jaipur, completed May 2025 with a 9.06 CGPA. CBSE XII from The Khaitan School, Noida with 93.4%.",
    facts: ["B.Tech CSE: 9.06 CGPA", "Manipal University Jaipur", "CBSE XII: 93.4%"],
  },
  certifications: {
    command: "ls certifications/",
    title: "Certifications",
    body:
      "Certifications include Microsoft Certified: DevOps Engineer Expert, Microsoft Certified: Azure Administrator Associate, Microsoft Certified: Azure Fundamentals, AWS Academy Cloud Foundations, Oracle Cloud Foundations, and NPTEL Algorithms.",
    facts: ["Azure DevOps Engineer Expert", "Azure Administrator Associate", "Azure Fundamentals", "AWS Academy Cloud Foundations"],
  },
  recognition: {
    command: "cat achievements.md",
    title: "Achievements",
    body:
      "Achievements include Dean's List of Excellence for semesters 3-6, 1st place in IEEE Coding Relay among 50+ participants, and Top 4 at MUJ HackX among 180+ teams and 1000+ participants.",
    facts: ["Dean's List: semesters 3-6", "IEEE Coding Relay: 1st place", "MUJ HackX: Top 4"],
  },
  contact: {
    command: "cat contact.vcard",
    title: "Contact",
    body:
      "Reach Arsh by email, phone, LinkedIn, or GitHub. The contact form can be used for roles, collaborations, or project discussions.",
    facts: [`Email: ${profile.email}`, `Phone: ${profile.phone}`, "LinkedIn and GitHub available"],
  },
};

const hoverGuideDetails = {
  "skill-ai": {
    command: "inspect skills --ai",
    title: "AI Engineering Skills",
    body:
      "Primary AI signal: OpenAI APIs, Azure OpenAI, prompt engineering, LangChain, RAG, agents, NLP, semantic search, and vector database concepts.",
    facts: ["Use this for: GenAI Engineer roles", "Strong match: LLM apps and RAG", "Project proof: WildLens"],
  },
  "skill-backend": {
    command: "inspect skills --backend",
    title: "Backend and Product Engineering",
    body:
      "Arsh can build the API layer around AI features: FastAPI, Python, REST contracts, JWT auth, SQLAlchemy, media uploads, and React product UX.",
    facts: ["Backend: FastAPI + Python", "Frontend: React + TypeScript", "Auth: JWT"],
  },
  "skill-cloud": {
    command: "inspect skills --cloud",
    title: "Cloud AI Deployment",
    body:
      "This is the production edge: Azure, Azure DevOps, Terraform, Bicep, Docker, GitHub Actions, Azure Monitor, and Application Insights.",
    facts: ["Useful for: AI API deployment", "Release work: 40% faster", "Monitoring: 35% MTTR improvement"],
  },
  "skill-data": {
    command: "inspect skills --data",
    title: "Data and Tooling",
    body:
      "Data layer skills support AI products through SQL persistence, pandas/NumPy processing, scripting, Streamlit prototypes, and Git workflows.",
    facts: ["Databases: SQLite, MySQL, SQL", "Tools: PowerShell, Git", "Analysis: Pandas, NumPy"],
  },
  grade: {
    command: "cat education.json",
    title: "Academic Signal",
    body:
      "Arsh completed B.Tech in Computer Science and Engineering from Manipal University Jaipur with a 9.06 CGPA.",
    facts: ["Degree: B.Tech CSE", "CGPA: 9.06", "Also: CBSE XII 93.4%"],
  },
  "cert-devops": {
    command: "verify cert --azure-devops-expert",
    title: "Azure DevOps Expert",
    body:
      "This certification supports roles where AI systems need real deployment pipelines, release practices, and cloud delivery discipline.",
    facts: ["Microsoft certification", "CI/CD credibility", "Good for AI platform teams"],
  },
  "cert-admin": {
    command: "verify cert --azure-admin",
    title: "Azure Administrator Associate",
    body:
      "This backs Azure infrastructure, monitoring, networking, and operations knowledge for deploying AI-backed applications.",
    facts: ["Microsoft certification", "Azure ops", "Monitoring and resources"],
  },
  "cert-fundamentals": {
    command: "verify cert --azure-fundamentals",
    title: "Azure Fundamentals",
    body:
      "Microsoft Azure fundamentals certification covering core cloud concepts, Azure services, security, pricing, and support.",
    facts: ["Microsoft certification", "Azure cloud basics", "Core platform literacy"],
  },
  "cert-aws": {
    command: "verify cert --aws-academy",
    title: "AWS Academy Cloud Foundations",
    body:
      "AWS Academy certification covering foundational cloud computing, core AWS services, architecture concepts, security, and pricing.",
    facts: ["AWS Academy", "Cloud foundations", "Cross-cloud exposure"],
  },
  "cert-oracle": {
    command: "verify cert --oracle-cloud",
    title: "Oracle Cloud Foundations",
    body:
      "Oracle Cloud Foundations credential showing familiarity with another major cloud platform and cloud infrastructure concepts.",
    facts: ["Oracle Cloud", "Cloud foundations", "Platform fundamentals"],
  },
  "cert-nptel": {
    command: "verify cert --nptel-algorithms",
    title: "NPTEL Algorithms",
    body:
      "NPTEL Algorithms certification supporting core computer science fundamentals and structured problem solving.",
    facts: ["Algorithms", "Computer science fundamentals", "Problem solving"],
  },
  "achievement-deans": {
    command: "cat achievement --deans-list",
    title: "Dean's List",
    body:
      "Academic consistency signal: top performer across semesters 3-6, reinforcing reliability and learning speed.",
    facts: ["Semesters 3-6", "Top performer", "Pairs with 9.06 CGPA"],
  },
  "achievement-ieee": {
    command: "cat achievement --ieee-coding-relay",
    title: "IEEE Coding Relay Winner",
    body:
      "Competitive programming signal: 1st place, finishing 15% faster than the runner-up among 50+ participants.",
    facts: ["1st place", "50+ participants", "15% faster than runner-up"],
  },
  "achievement-hackx": {
    command: "cat achievement --muj-hackx",
    title: "MUJ HackX Finalist",
    body:
      "Hackathon signal: top 4 out of 180+ teams and 1000+ participants, showing fast product building under pressure.",
    facts: ["Top 4", "180+ teams", "1000+ participants"],
  },
};

const terminalOptions = [
  ["1", "profile", "Profile summary", "home"],
  ["2", "skills", "Skills / AI stack", "skills"],
  ["3", "projects", "Project proof", "projects"],
  ["4", "experience", "Experience", "experience"],
  ["5", "education", "Education / CGPA", "education"],
  ["6", "certifications", "Certifications", "certifications"],
  ["7", "achievements", "Achievements", "recognition"],
  ["8", "contact", "Contact", "contact"],
];

function GalacticBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const starCount = 900;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const basePositions = new Float32Array(starCount * 3);
    const palette = [new THREE.Color("#ffffff"), new THREE.Color("#70f7d2"), new THREE.Color("#9ea7ff"), new THREE.Color("#f5c76b")];

    for (let i = 0; i < starCount; i += 1) {
      const radius = 2.8 + Math.random() * 8.5;
      const angle = Math.random() * Math.PI * 2;
      const arm = Math.sin(angle * 2.2) * 0.9;
      const x = Math.cos(angle) * radius + arm + (Math.random() - 0.5) * 2.8;
      const y = Math.sin(angle) * radius * 0.42 + (Math.random() - 0.5) * 6.2;
      const z = -Math.random() * 8;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      sizes[i] = 0.018 + Math.random() * 0.04;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    const cursor = { x: 0, y: 0, active: 0 };
    const handlePointer = (event) => {
      cursor.x = (event.clientX / window.innerWidth) * 2 - 1;
      cursor.y = -(event.clientY / window.innerHeight) * 2 + 1;
      cursor.active = 1;
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointer);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const pos = geometry.attributes.position.array;
      cursor.active *= 0.975;

      for (let i = 0; i < starCount; i += 1) {
        const ix = i * 3;
        const wave = Math.sin(elapsed * (1.4 + sizes[i] * 18) + i * 0.37);
        const pullX = cursor.x * cursor.active * 0.18 * (1 + sizes[i] * 10);
        const pullY = cursor.y * cursor.active * 0.12 * (1 + sizes[i] * 10);
        pos[ix] = basePositions[ix] + pullX + wave * 0.015;
        pos[ix + 1] = basePositions[ix + 1] + pullY + Math.cos(elapsed * 1.15 + i) * 0.012;
      }

      geometry.attributes.position.needsUpdate = true;
      material.opacity = 0.58 + Math.sin(elapsed * 0.7) * 0.12 + cursor.active * 0.2;
      stars.rotation.z += 0.00045;
      stars.rotation.y = cursor.x * 0.035;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div className="galactic-background" ref={mountRef} aria-hidden="true" />
      <div className="cursor-nebula" aria-hidden="true" />
    </>
  );
}

function Loader() {
  const [progress, setProgress] = useState(0);
  const hidden = progress >= 100;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => Math.min(value + 4, 100));
    }, 28);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={`loader ${hidden ? "loader-done" : ""}`} aria-hidden={hidden}>
      <div className="loader-shell">
        <p>Loading portfolio</p>
        <strong>{progress}%</strong>
        <div>
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function SkillOrb() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 170;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [new THREE.Color("#70f7d2"), new THREE.Color("#9ea7ff"), new THREE.Color("#f5c76b")];

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1.2 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      const color = palette[i % palette.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ size: 0.045, transparent: true, opacity: 0.95, vertexColors: true }),
    );
    group.add(particles);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.82, 2),
      new THREE.MeshStandardMaterial({
        color: "#0f1719",
        emissive: "#27d6b0",
        emissiveIntensity: 0.72,
        roughness: 0.22,
        metalness: 0.48,
      }),
    );
    group.add(core);

    const lineMaterial = new THREE.LineBasicMaterial({ color: "#70f7d2", transparent: true, opacity: 0.28 });
    const rings = [1.35, 2.05, 2.72].map((radius, index) => {
      const curve = new THREE.EllipseCurve(0, 0, radius, radius * 0.5, 0, Math.PI * 2);
      const ring = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(150)),
        lineMaterial,
      );
      ring.rotation.x = 0.6 * index;
      ring.rotation.y = 0.35 + 0.5 * index;
      group.add(ring);
      return ring;
    });

    scene.add(new THREE.AmbientLight("#dffdf6", 1.1));
    const light = new THREE.PointLight("#70f7d2", 16, 20);
    light.position.set(3, 3, 5);
    scene.add(light);

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let frame;
    const animate = () => {
      group.rotation.y += 0.004;
      particles.rotation.x += 0.0015;
      core.rotation.x += 0.006;
      core.rotation.y += 0.005;
      rings.forEach((ring, index) => {
        ring.rotation.z += 0.002 + index * 0.001;
      });
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      mount.removeChild(renderer.domElement);
      particleGeometry.dispose();
      particles.material.dispose();
      core.geometry.dispose();
      core.material.dispose();
      rings.forEach((ring) => ring.geometry.dispose());
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="orb-canvas" aria-label="Animated AI cloud orb" />;
}

function GuideFigure() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 4.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const botGroup = new THREE.Group();
    scene.add(botGroup);

    const material = new THREE.MeshStandardMaterial({
      color: "#70f7d2",
      emissive: "#145f50",
      emissiveIntensity: 0.38,
      roughness: 0.34,
      metalness: 0.42,
    });
    const darkMaterial = new THREE.MeshStandardMaterial({
      color: "#111820",
      emissive: "#0c302b",
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.5,
    });
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: "#f5c76b" });

    const head = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.82, 0.74), material);
    head.position.y = 0.72;
    botGroup.add(head);

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 0.76, 8, 18), darkMaterial);
    body.position.y = -0.22;
    botGroup.add(body);

    [-0.27, 0.27].forEach((x) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), eyeMaterial);
      eye.position.set(x, 0.79, 0.39);
      botGroup.add(eye);
    });

    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 12), material);
    antenna.position.y = 1.32;
    botGroup.add(antenna);

    const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), eyeMaterial);
    antennaTip.position.y = 1.54;
    botGroup.add(antennaTip);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.012, 12, 96),
      new THREE.MeshBasicMaterial({ color: "#70f7d2", transparent: true, opacity: 0.45 }),
    );
    ring.rotation.x = Math.PI / 2.8;
    botGroup.add(ring);

    scene.add(new THREE.AmbientLight("#ffffff", 1.1));
    const light = new THREE.PointLight("#70f7d2", 9, 12);
    light.position.set(2, 3, 4);
    scene.add(light);

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let frame;
    const animate = () => {
      botGroup.rotation.y = Math.sin(Date.now() * 0.0012) * 0.24;
      botGroup.position.y = Math.sin(Date.now() * 0.002) * 0.06;
      ring.rotation.z += 0.014;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      mount.removeChild(renderer.domElement);
      scene.traverse((item) => {
        if (item.geometry) item.geometry.dispose();
      });
      material.dispose();
      darkMaterial.dispose();
      eyeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="guide-figure" ref={mountRef} aria-label="Animated AI guide figure" />;
}

function FloatingGuide() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedTopic, setSelectedTopic] = useState("home");
  const [hoveredTopic, setHoveredTopic] = useState(null);
  const [command, setCommand] = useState("");
  const [position, setPosition] = useState({ x: null, y: null });
  const [dragging, setDragging] = useState(null);
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 620px)").matches : false,
  );

  useEffect(() => {
    const ids = Object.keys(guideTopics);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
          setSelectedTopic((current) => (current === activeSection ? visible.target.id : current));
        }
      },
      { rootMargin: "-28% 0px -45% 0px", threshold: [0.16, 0.32, 0.5, 0.68] },
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [activeSection]);

  useEffect(() => {
    const handleHover = (event) => {
      const target = event.target.closest?.("[data-guide-key]");
      setHoveredTopic(target?.dataset.guideKey || null);
    };

    document.addEventListener("mouseover", handleHover);
    document.addEventListener("pointerover", handleHover);
    document.addEventListener("click", handleHover);
    return () => {
      document.removeEventListener("mouseover", handleHover);
      document.removeEventListener("pointerover", handleHover);
      document.removeEventListener("click", handleHover);
    };
  }, []);

  useEffect(() => {
    if (!dragging) return undefined;

    const handleMove = (event) => {
      const nextX = event.clientX - dragging.offsetX;
      const nextY = event.clientY - dragging.offsetY;
      const width = 380;
      const height = 540;
      setPosition({
        x: Math.max(10, Math.min(window.innerWidth - width - 10, nextX)),
        y: Math.max(10, Math.min(window.innerHeight - height - 10, nextY)),
      });
    };

    const stopDrag = () => setDragging(null);
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", stopDrag);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", stopDrag);
    };
  }, [dragging]);

  const runCommand = (value) => {
    const normalized = value.trim().toLowerCase();
    const match = terminalOptions.find(
      ([number, key, label, target]) =>
        normalized === number ||
        normalized === key ||
        normalized === target ||
        normalized === label.toLowerCase() ||
        label.toLowerCase().includes(normalized),
    );
    if (match) {
      setHoveredTopic(null);
      setSelectedTopic(match[3]);
      setCommand("");
    }
  };

  const topic = hoverGuideDetails[hoveredTopic] || hoverGuideDetails[selectedTopic] || guideTopics[selectedTopic] || guideTopics.home;
  const promptMode = hoveredTopic ? "hover" : "manual";
  const floatingStyle =
    position.x == null
      ? undefined
      : {
          left: `${position.x}px`,
          top: `${position.y}px`,
          right: "auto",
          bottom: "auto",
        };

  return (
    <aside
      className={`floating-guide ${collapsed ? "is-collapsed" : ""}`}
      style={floatingStyle}
      aria-label="AI portfolio guide"
    >
      <button
        className="guide-toggle"
        type="button"
        onClick={() => setCollapsed((value) => !value)}
        aria-expanded={!collapsed}
      >
        <Terminal size={18} />
        <span>{collapsed ? "Open Terminal" : "Hide Terminal"}</span>
      </button>
      {!collapsed && (
        <div className="guide-panel">
          <div
            className="guide-top guide-drag-handle"
            onPointerDown={(event) => {
              if (event.target.closest("button, input")) return;
              const rect = event.currentTarget.closest(".floating-guide").getBoundingClientRect();
              setPosition({ x: rect.left, y: rect.top });
              setDragging({ offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top });
            }}
          >
            <div>
              <p>portfolio.terminal</p>
              <span>drag window / type a command</span>
            </div>
          </div>
          <div className="guide-terminal">
            <div className="guide-windowbar">
              <span />
              <span />
              <span />
              <em>{promptMode}.arsh</em>
            </div>
            <p>
              <b>arsh.bot$</b> {topic.command}
            </p>
            <p className="guide-status">
              <b>mode:</b> {promptMode === "hover" ? "explaining hovered item" : "selected topic"}
            </p>
            <h3>{topic.title}</h3>
            <span className="guide-output">{topic.body}</span>
            {topic.facts?.length ? (
              <ul>
                {topic.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            ) : null}
            <div className="terminal-menu" aria-label="Terminal options">
              <p className="terminal-menu-title">available commands</p>
              {terminalOptions.map(([number, key, label, target]) => (
                <button
                  type="button"
                  key={key}
                  className={selectedTopic === target && !hoveredTopic ? "active" : ""}
                  onClick={() => runCommand(number)}
                >
                  <span>[{number}]</span> {key}
                  <em>{label}</em>
                </button>
              ))}
            </div>
            <form
              className="terminal-command"
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(command);
              }}
            >
              <label htmlFor="bot-command">arsh.bot$</label>
              <input
                id="bot-command"
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    runCommand(command);
                  }
                }}
                placeholder="type 1, skills, contact..."
                autoComplete="off"
              />
            </form>
          </div>
        </div>
      )}
    </aside>
  );
}

function TerminalCard() {
  const lines = [
    ["whoami", "Arsh Kasid"],
    ["target", "Generative AI Engineer roles"],
    ["builds", "LLM apps, RAG flows, agents, AI APIs"],
    ["deploys", "FastAPI, Azure, Docker, CI/CD, monitoring"],
    ["status", "ready for AI product teams"],
  ];

  return (
    <article className="terminal-card">
      <div className="terminal-top">
        <span />
        <span />
        <span />
        <p>arsh@portfolio</p>
      </div>
      <div className="terminal-body">
        {lines.map(([command, value]) => (
          <div className="terminal-line" key={command}>
            <p>
              <b>$</b> {command}
            </p>
            <span>{value}</span>
          </div>
        ))}
        <p className="terminal-input">
          <b>$</b> apply --role generative-ai-engineer --ready-to-ship <i />
        </p>
      </div>
    </article>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "Portfolio inquiry",
    message: "Can you help us build or deploy an LLM-powered feature?",
  });

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  return (
    <section className="contact section-block" id="contact" data-guide-key="contact">
      <div className="section-kicker">
        <MessageSquareText size={18} />
        <span>Contact</span>
      </div>
      <div className="contact-grid">
        <div>
              <h2>Hiring for AI engineering? Let us talk about the first build.</h2>
          <div className="contact-methods">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <ArrowUpRight size={18} />
              LinkedIn
            </a>
            <span>
              <MapPin size={18} />
              {profile.location}
            </span>
          </div>
        </div>
        <form className="contact-form" action="https://formsubmit.co/arshkasid046@gmail.com" method="POST">
          <input type="hidden" name="_subject" value={`Portfolio inquiry: ${form.subject || "New message"}`} />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_replyto" value={form.email} />
          <input name="name" value={form.name} onChange={update("name")} placeholder="Your Name" aria-label="Your name" required />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="Your Email"
            aria-label="Your email"
            required
          />
          <input name="subject" value={form.subject} onChange={update("subject")} placeholder="Subject" aria-label="Subject" required />
          <textarea name="query" value={form.message} onChange={update("message")} placeholder="Message" aria-label="Message" required />
          <button className="primary-action" type="submit">
            <Send size={18} />
            Send Message
          </button>
          <p className="contact-note">Submits through FormSubmit. First live submission may ask you to confirm this Gmail address once.</p>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <GalacticBackground />
      <Loader />
      <FloatingGuide />
      <main>
        <nav className="nav">
          <a className="brand" href="#home" aria-label="Arsh Kasid home">
            AK
          </a>
          <div className="nav-links">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </nav>

        <section className="hero" id="home" data-guide-key="home">
          <div className="hero-copy" data-guide-key="home">
            <p className="eyebrow">
              <Sparkles size={16} />
              Hey, I'm Arsh
            </p>
            <h1>
              I build <span>LLM products</span> from prototype to production.
            </h1>
            <p className="type-line"># {profile.title}</p>
            <p className="summary">
              I build AI features with OpenAI-compatible APIs, RAG workflows, agent-style assistants,
              FastAPI backends, React interfaces, and Azure-ready deployment pipelines. I am aiming for
              roles where AI prototypes need to become reliable products.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#contact" data-guide-key="contact">
                <Mail size={18} />
                Get in Touch
              </a>
              <a className="ghost-action" href={profile.github} target="_blank" rel="noreferrer" data-guide-key="projects">
                <Code2 size={18} />
                GitHub
              </a>
              <a className="ghost-action" href={profile.resume} target="_blank" rel="noreferrer" data-guide-key="education">
                <Download size={18} />
                View Resume
              </a>
              <a className="ghost-action" href={profile.linkedin} target="_blank" rel="noreferrer" data-guide-key="contact">
                <ArrowUpRight size={18} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <SkillOrb />
            <div className="portrait-orbit" data-guide-key="about">
              <div className="portrait-ring ring-a" />
              <div className="portrait-ring ring-b" />
              <div className="portrait-frame">
                <img src="/arsh-profile.jpg" alt="Arsh Kasid" />
              </div>
              <div className="portrait-chip chip-ai">AI</div>
              <div className="portrait-chip chip-rag">RAG</div>
              <div className="portrait-chip chip-cloud">Cloud</div>
            </div>
            <div className="profile-tile">
              <p>ARSH KASID</p>
              <span>LLM APPS / RAG / AI APIs</span>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Impact highlights">
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="about section-block" id="about" data-guide-key="about">
          <div className="section-kicker">
            <Terminal size={18} />
            <span>About</span>
          </div>
          <div className="about-grid">
            <div>
              <h2>Generative AI engineer with cloud production instincts.</h2>
              <p>
                I build practical AI software that moves from demo to deployed workflow. My work combines
                LLM product features, prompt systems, FastAPI services, responsive React interfaces, and
                Azure automation so AI features can be tested, shipped, monitored, and improved.
              </p>
              <div className="about-cards">
                <article data-guide-key="contact">
                  <Mail size={18} />
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </article>
                <article data-guide-key="contact">
                  <MapPin size={18} />
                  <span>Location</span>
                  <strong>{profile.location}</strong>
                </article>
                <article data-guide-key="grade">
                  <GraduationCap size={18} />
                  <span>Education</span>
                  <strong>B.Tech CSE, CGPA 9.06</strong>
                </article>
              </div>
            </div>
            <TerminalCard />
          </div>
          <div className="core-grid">
            {coreAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </section>

        <section className="ai-focus section-block" id="ai-focus" data-guide-key="ai-focus">
          <div className="section-kicker">
            <BrainCircuit size={18} />
            <span>AI Focus</span>
          </div>
          <div className="section-heading split-heading">
            <h2>What I bring to AI teams</h2>
            <p>
              A practical mix of LLM feature building, backend engineering, cloud delivery, and product
              UI thinking.
            </p>
          </div>
          <div className="ai-grid">
            {aiCapabilities.map((capability) => (
              <article key={capability.title} data-guide-key="ai-focus">
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills section-block" id="skills" data-guide-key="skills">
          <div className="section-kicker">
            <Cloud size={18} />
            <span>Skills</span>
          </div>
          <div className="section-heading">
            <h2>AI stack and engineering tools I can use on day one.</h2>
          </div>
          <div className="skill-board">
            <div className="skill-radar" data-guide-key="skills">
              <div className="radar-ring ring-one" />
              <div className="radar-ring ring-two" />
              <div className="radar-ring ring-three" />
              <div className="radar-core">
                <Cpu size={30} />
                <span>AI Stack</span>
              </div>
            </div>
            <div className="skill-lanes">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
              <article key={group.name} data-guide-key={group.key}>
                <div className="skill-lane-head">
                  <Icon size={22} />
                  <div>
                    <h3>{group.name}</h3>
                    <span>{group.level}% role match</span>
                  </div>
                </div>
                <div className="skill-meter">
                  <span style={{ width: `${group.level}%` }} />
                </div>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
              );
            })}
            </div>
          </div>
        </section>

        <section className="projects section-block" id="projects" data-guide-key="projects">
          <div className="section-kicker">
            <Code2 size={18} />
            <span>Projects</span>
          </div>
          <div className="section-heading split-heading">
            <h2>AI-heavy builds and product systems</h2>
            <p>Resume projects across AI wildlife tooling, public-sector workflow systems, inventory dashboards, and commerce operations.</p>
          </div>
          <div className="project-stack">
            {projects.map((project) => (
              <article className="project-card" key={project.name} data-guide-key="projects">
                <div className="marquee">
                  <span>VIEW DETAILS - VIEW DETAILS - VIEW DETAILS - VIEW DETAILS -</span>
                </div>
                <div className="project-preview">
                  <strong>{project.accent}</strong>
                  <div />
                </div>
                <div className="project-content">
                  <p>{project.headline}</p>
                  <h3>{project.name}</h3>
                  <span>{project.detail}</span>
                  <div className="project-tags">
                    {project.stack.map((tech) => (
                      <em key={tech}>{tech}</em>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-block" id="experience" data-guide-key="experience">
          <div className="section-kicker">
            <BriefcaseBusiness size={18} />
            <span>Experience</span>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article key={`${item.org}-${item.role}`} data-guide-key="experience">
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.org}</p>
                </div>
                <p>{item.body}</p>
                <span>{item.period}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="recognition section-block" id="recognition" data-guide-key="recognition">
          <div className="section-heading split-heading">
            <div>
              <div className="section-kicker">
                <Award size={18} />
                <span>Recognition</span>
              </div>
              <h2>Signals beyond the resume bullets.</h2>
            </div>
            <p>Achievements and certifications are separated so education, cloud credentials, and competition results stay easy to scan.</p>
          </div>
          <div className="recognition-grid">
            <div>
              <h3 className="recognition-column-title">Achievements</h3>
              <div className="achievement-timeline">
                {achievements.map(([key, name, detail], index) => (
                  <article key={name} data-guide-key={key}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <Trophy size={20} />
                      <h3>{name}</h3>
                      <p>{detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <h3 className="recognition-column-title">Main Certifications</h3>
              <div className="cert-console">
                {certifications.map(([key, cert, detail]) => (
                  <article key={cert} data-guide-key={key}>
                    <ShieldCheck size={18} />
                    <div>
                      <h3>{cert}</h3>
                      <span>{detail}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactForm />

        <footer>
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.title}</p>
          </div>
          <a href={`mailto:${profile.email}`}>
            {profile.email}
            <MessageSquareText size={16} />
          </a>
        </footer>
      </main>
    </>
  );
}
