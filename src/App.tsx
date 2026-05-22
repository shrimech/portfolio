/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';
import * as THREE from 'three';
import { 
  Github, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Database, 
  Globe, 
  ChevronRight,
  Briefcase,
  GraduationCap,
  Layers,
  Award,
  Linkedin,
  FileText,
  Truck
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  contributorRequest?: {
    roles: string[];
  };
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

interface Education {
  degree: string;
  institution: string;
  period: string;
}

// --- Data ---

const PROJECTS: Project[] = [
  {
    title: "AgroSmartPump",
    description: "Intelligent Solar-Powered Irrigation System. Designed to optimize water usage and energy efficiency using sensor networks and automated control logic.",
    tags: ["C++", "Embedded Systems", "IoT", "Solar Energy"],
    icon: <Cpu className="w-6 h-6" />,
    contributorRequest: {
      roles: ["Expert Hydraulique", "Ingénieur Énergie Solaire", "Ingénieur Électronique"]
    }
  },
  {
    title: "AI-Nabat",
    description: "AI-Based Crop Disease Detection & Advisory System. Machine learning model to detect crop diseases from images and provide real-time recommendations.",
    tags: ["Python", "Machine Learning", "REST API", "React"],
    icon: <Layers className="w-6 h-6" />
  },
    {
    title: "contrucktor",
    description: "A modern web application connecting customers with truck drivers for delivery services. Features real-time bidding, GPS tracking, and secure payment integration, optimized for heavy transport logistics.",
    tags: ["React", "Node.js", "Geolocation", "Real-time"],
    icon: <Truck className="w-6 h-6" />
  },
  {
    title: "LEAD-AI Club",
    description: "Founder & President. Established a student AI club focused on practical applications, organizing workshops and hackathons.",
    tags: ["Leadership", "Community", "AI Literacy"],
    icon: <Award className="w-6 h-6" />
  }

];

const EXPERIENCES: Experience[] = [
  {
    role: "Freelance Web Developer",
    company: "Self-Employed",
    period: "2023 – Present",
    description: [
      "Designed and developed backend-driven web applications using Java and Spring Boot.",
      "Built and integrated RESTful APIs to support dynamic features and data persistence.",
      "Translated business requirements into technical solutions for various clients.",
      "Implemented structured application logic and data models for scalability."
    ]
  },
  {
    role: "System Administrator Intern",
    company: "Atacadao, Kénitra",
    period: "2022 (7 months)",
    description: [
      "Assisted in maintenance and monitoring of corporate IT systems and network infrastructure.",
      "Supported user account management and troubleshooting of hardware/software issues.",
      "Implemented security protocols in a large-scale retail environment."
    ]
  }
];

const EDUCATION: Education[] = [
  {
    degree: "Software Development / Programming",
    institution: "1337 Coding School",
    period: "2024 – Present"
  },
  {
    degree: "Licence in Physics",
    institution: "Université Ibn Tofail, Kenitra",
    period: "2020 – 2024"
  }
];

const SKILLS = {
  programming: [
    { name: "Javascript", icon: "javascript" },
    { name: "Python", icon: "python" },
    { name: "C", icon: "c" },
    { name: "C++", icon: "cplusplus" }
  ],
  systems: [
    { name: "Linux", icon: "linux" },
    { name: "Arch Linux", icon: "archlinux" },
    { name: "Ubuntu", icon: "ubuntu" },
    { name: "Shell Scripting", icon: "gnubash" },
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" }
  ],
  databases: [
    { name: "MySQL", icon: "mysql" },
    { name: "MongoDB", icon: "mongodb" }
  ],
  languages: ["Arabic (Native)", "English (Professional)", "French (Professional)"]
};

// --- Components ---

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY, ringX, ringY]);

  const springConfig = { stiffness: 500, damping: 28 };
  const ringSpringConfig = { stiffness: 150, damping: 20 };
  
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);
  const rx = useSpring(ringX, ringSpringConfig);
  const ry = useSpring(ringY, ringSpringConfig);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-brand-accent rounded-full pointer-events-none z-[100] mix-blend-screen"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-brand-accent/30 rounded-full pointer-events-none z-[99] mix-blend-screen"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  );
};

const DynamicBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const background = useTransform(
    [mouseX, mouseY],
    ([x, y]) => `radial-gradient(800px circle at ${x}px ${y}px, rgba(6, 182, 212, 0.08), transparent 80%)`
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div 
        className="absolute inset-0"
        style={{ background }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-accent/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-secondary/10 blur-[120px] rounded-full animate-pulse delay-700" />
    </div>
  );
};

const RotatingGlobe = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    
    const handleResize = () => {
      if (!containerRef.current) return;
      const newSize = containerRef.current.clientWidth;
      renderer.setSize(newSize, newSize);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    // Initial setup
    const size = containerRef.current.clientWidth;
    renderer.setSize(size, size);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Globe Group (to rotate everything together)
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Globe
    const geometry = new THREE.SphereGeometry(1, 174, 174);
    const textureLoader = new THREE.TextureLoader();
    
    // Using a high-quality earth texture
    const texture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg');
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      shininess: 5,
      transparent: true,
      opacity: 0.9,
    });
    
    const globe = new THREE.Mesh(geometry, material);
    globeGroup.add(globe);

    // Initial orientation to show Morocco
    const lon = -6.8416;
    const theta = (lon + 180) * (Math.PI / 180);
    globeGroup.rotation.y = -theta + Math.PI / 2;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 3);
    pointLight.position.set(5, 3, 5);
    scene.add(pointLight);

    camera.position.z = 1.8;

    // Animation
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      globeGroup.rotation.y += 0.005;
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative group"
    >
      <div className="absolute inset-0 rounded-full bg-brand-accent/5 blur-[100px] group-hover:bg-brand-accent/10 transition-all duration-500" />
    </div>
  );
};

const Typewriter = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse ml-1 inline-block w-2 h-5 bg-brand-accent align-middle" />
    </span>
  );
};

const MagneticButton = ({ children, className, href }: { children: React.ReactNode, className?: string, href?: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.a>
  );
};

const Marquee = ({ text }: { text: string }) => (
  <div className="relative flex overflow-x-hidden border-y border-white/5 bg-white/[0.02] py-4">
    <div className="animate-marquee whitespace-nowrap flex gap-8">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-4xl font-bold font-mono text-white/10 uppercase tracking-tighter">
          {text} <span className="text-brand-accent">/</span>
        </span>
      ))}
    </div>
    <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-8">
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-4xl font-bold font-mono text-white/10 uppercase tracking-tighter">
          {text} <span className="text-brand-accent">/</span>
        </span>
      ))}
    </div>
  </div>
);

const Section = ({ title, icon: Icon, children, id, number }: { title: string, icon: any, children: React.ReactNode, id: string, number: string }) => (
  <section id={id} className="py-24 border-t border-white/10 relative">
    <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-12">
      <div className="hidden lg:flex flex-col items-center gap-4">
        <span className="text-6xl font-display text-white/5 select-none">{number}</span>
        <div className="w-px h-full bg-gradient-to-b from-brand-accent/50 to-transparent" />
      </div>
      <div>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-10 h-10 rounded-lg bg-brand-accent/10 flex items-center justify-center text-brand-accent border border-brand-accent/20">
            <Icon className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight">{title}</h2>
        </div>
        {children}
      </div>
    </div>
  </section>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-brand-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-display text-brand-accent text-3xl tracking-tighter uppercase">
            SHRIMECH<span className="terminal-cursor" />
          </div>
          <div className="hidden md:flex items-center gap-10 text-[10px] font-mono text-brand-muted uppercase tracking-[0.3em]">
            {['experience', 'projects', 'skills', 'education'].map((item) => (
              <a 
                key={item} 
                href={`#${item}`} 
                className="hover:text-brand-accent transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a 
              href="https://drive.google.com/file/d/1qHTxM-AUIz4itak42F7Eu-Xu4KVVNF6L/view?usp=sharing" 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-1.5 rounded-full border border-brand-accent/30 text-brand-accent hover:bg-brand-accent hover:text-brand-bg transition-all duration-300"
            >
              CV
            </a>
          </div>
          <MagneticButton 
            href="mailto:eddinen77@gmail.com"
            className="px-5 py-2 rounded-full bg-brand-accent text-brand-bg font-bold text-sm hover:scale-105 transition-transform"
          >
            HIRE ME
          </MagneticButton>
        </div>
      </nav>
    </>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-brand-bg relative cursor-none overflow-x-hidden">
      <CustomCursor />
      <DynamicBackground />
      <Nav />
      
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-32 relative z-10">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center border-b border-white/10 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-brand-accent/10 text-brand-accent text-[10px] font-mono mb-8 border border-brand-accent/20 tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                Available for new opportunities
              </div>
              
              <h1 className="text-7xl sm:text-8xl md:text-9xl font-display uppercase leading-[0.85] mb-8 tracking-tighter">
                HRIMECHE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-secondary">Salah Eddine</span>
              </h1>
              
              <p className="text-lg md:text-xl text-brand-muted max-w-xl leading-relaxed mb-12 font-light border-l-2 border-brand-accent/30 pl-6">
                <Typewriter text="Software Engineer & Full Stack Developer based in Morocco. Specialized in building robust backend systems and intelligent hardware solutions." />
              </p>
              
              <div className="flex flex-wrap gap-6">
                <MagneticButton 
                  href="mailto:eddinen77@gmail.com"
                  className="px-8 py-4 bg-brand-accent text-brand-bg font-display text-lg uppercase tracking-wider hover:bg-brand-secondary transition-colors"
                >
                  Let's Talk
                </MagneticButton>
                <div className="flex items-center gap-4">
                  {[
                    { icon: Github, href: "https://github.com/shrimech" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/salah-eddine-hrimeche-40423b1a6/" }
                  ].map((social, i) => (
                    <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-accent hover:text-brand-accent transition-all">
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] border border-white/5 rounded-full p-8">
                <div className="absolute inset-0 border border-brand-accent/10 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 border border-brand-secondary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <RotatingGlobe />
              </div>
              <div className="absolute -bottom-10 -left-10 hidden lg:block">
                <div className="p-6 glass border-brand-accent/20 rounded-sm">
                  <div className="text-xs font-mono text-brand-accent mb-2 uppercase tracking-widest">Location</div>
                  <div className="text-xl font-display uppercase">Kenitra, Morocco</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Marquee Section */}
        <div className="py-12">
          <Marquee text="Software Engineering / Full Stack Development / Systems Administration / AI / Machine Learning" />
        </div>

        {/* Experience Section */}
        <Section title="Professional Experience" icon={Briefcase} id="experience" number="01">
          <div className="space-y-16">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-[200px_1fr] gap-8 group"
              >
                <div className="text-brand-muted font-mono text-xs pt-2 uppercase tracking-widest">
                  {exp.period}
                </div>
                <div className="relative">
                  <h3 className="text-3xl font-display uppercase mb-2 group-hover:text-brand-accent transition-colors">{exp.role}</h3>
                  <div className="text-brand-secondary font-mono text-sm mb-6 uppercase tracking-widest">{exp.company}</div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-3 text-brand-muted text-sm leading-relaxed font-light p-4 bg-white/[0.02] border border-white/5 rounded-sm">
                        <div className="w-1 h-1 rounded-full bg-brand-accent mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <Section title="Featured Projects" icon={Globe} id="projects" number="02">
          <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-brand-bg p-12 flex flex-col h-full group hover:bg-brand-accent/5 transition-colors"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="text-brand-accent">
                    {project.icon}
                  </div>
                  <div className="text-4xl font-display text-white/5 group-hover:text-brand-accent/10 transition-colors">
                    0{idx + 1}
                  </div>
                </div>
                <h3 className="text-4xl font-display uppercase mb-6 group-hover:translate-x-2 transition-transform">{project.title}</h3>
                <p className="text-brand-muted mb-12 flex-grow leading-relaxed font-light">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-3 py-1.5 border border-white/10 text-brand-muted uppercase tracking-wider group-hover:border-brand-accent/30 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.contributorRequest && (
                  <div className="mt-auto pt-8 border-t border-white/5">
                    <div className="text-[10px] font-mono text-brand-accent mb-4 uppercase tracking-[0.2em]">Contributor Needed</div>
                    <div className="flex flex-wrap gap-3 mb-6">
                      {project.contributorRequest.roles.map((role) => (
                        <div key={role} className="text-xs font-light text-brand-muted italic flex items-center gap-2">
                          <span className="w-1 h-1 bg-brand-accent rounded-full" />
                          {role}
                        </div>
                      ))}
                    </div>
                    <MagneticButton 
                      href={`mailto:eddinen77@gmail.com?subject=Collaboration%20Inquiry:%20${project.title}`}
                      className="w-full py-4 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-display text-sm uppercase tracking-widest hover:bg-brand-accent hover:text-brand-bg transition-all text-center"
                    >
                      Join the Project
                    </MagneticButton>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Skills Section */}
        <Section title="Technical Arsenal" icon={Code2} id="skills" number="03">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "programming", items: SKILLS.programming, icon: Terminal },
              { title: "Systems", items: SKILLS.systems, icon: Cpu },
              { title: "Databases", items: SKILLS.databases, icon: Database }
            ].map((group, i) => (
              <div key={i} className="p-8 border border-white/5 bg-white/[0.02] rounded-sm">
                <h4 className="text-xl font-display uppercase mb-8 flex items-center gap-3 text-brand-accent">
                  <group.icon className="w-5 h-5" /> {group.title}
                </h4>
                <div className="flex flex-col gap-4">
                  {group.items.map(skill => (
                    <div key={skill.name} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <img 
                          src={`https://cdn.simpleicons.org/${skill.icon}`} 
                          alt={skill.name} 
                          className="w-4 h-4 grayscale group-hover:grayscale-0 transition-all"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-sm font-medium text-brand-muted group-hover:text-brand-text transition-colors">{skill.name}</span>
                      </div>
                      <div className="w-12 h-px bg-white/5 group-hover:bg-brand-accent/30 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Education Section */}
        <Section title="Education" icon={GraduationCap} id="education" number="04">
          <div className="grid md:grid-cols-2 gap-8">
            {EDUCATION.map((edu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border border-white/5 bg-white/[0.02] group hover:border-brand-accent/30 transition-all"
              >
                <div className="text-brand-accent font-mono text-[10px] mb-4 uppercase tracking-widest">{edu.period}</div>
                <h3 className="text-2xl font-display uppercase mb-2">{edu.degree}</h3>
                <p className="text-brand-muted text-sm uppercase tracking-wider">{edu.institution}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <footer className="py-24 border-t border-white/10 mt-32 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <h2 className="text-6xl md:text-8xl font-display uppercase tracking-tighter mb-8 leading-none">
                Let's build <br />
                <span className="text-brand-accent">something</span> <br />
                extraordinary.
              </h2>
              <p className="text-brand-muted max-w-md font-light text-lg">
                Always open to new projects, collaborations, or just a friendly chat about technology.
              </p>
            </div>
            
            <div className="flex flex-col gap-12 items-start lg:items-end">
              <div className="flex flex-wrap justify-start lg:justify-end gap-4">
                {[
                  { icon: Github, href: "https://github.com/shrimech", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/salah-eddine-hrimeche-40423b1a6/", label: "LinkedIn" },
                  { icon: FileText, href: "https://drive.google.com/file/d/1qHTxM-AUIz4itak42F7Eu-Xu4KVVNF6L/view?usp=sharing", label: "CV" },
                  { icon: Mail, href: "mailto:eddinen77@gmail.com", label: "Email" },
                  { icon: Phone, href: "tel:+212710914429", label: "Phone" }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href={social.href} 
                    target={social.href.startsWith('http') ? "_blank" : undefined}
                    rel={social.href.startsWith('http') ? "noreferrer" : undefined}
                    className="w-16 h-16 border border-white/10 flex items-center justify-center hover:text-brand-accent hover:border-brand-accent transition-all group"
                    title={social.label}
                  >
                    <social.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
              
              <div className="text-right">
                <p className="text-[10px] font-mono text-brand-muted uppercase tracking-[0.5em] mb-2">
                  Based in Kenitra, Morocco
                </p>
                <p className="text-[10px] font-mono text-brand-muted/40 uppercase tracking-[0.5em]">
                  © {new Date().getFullYear()} HRIMECHE Salah Eddine 
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
