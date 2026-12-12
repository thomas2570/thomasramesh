import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Folder, ArrowRight, Download } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Gohyred",
      desc: "An AI-powered career discovery and opportunity aggregation platform featuring real-time dashboarding, PDF resume parsing, and intelligent candidate-job matching.",
      tech: ["Next.js", "PostgreSQL", "Redis", "BullMQ", "Puppeteer"],
      live: "https://www.gohyred.com",
      image: "/gohyred.png"
    },
    {
      title: "EduFlow Academy",
      desc: "A modern, production-grade Learning Management System (LMS) built with the MERN stack. It features real-time WebRTC virtual classrooms, adaptive video learning, automated curriculum assessments, cryptographic SHA-256 verifiable PDF certifications, and an instructor studio with monetization analytics.",
      tech: ["React", "Node.js", "MongoDB", "WebRTC", "Socket.IO", "Tailwind CSS"],
      github: "https://github.com/thomas2570/fullstack-internship-projects/tree/main/FS-03",
      live: "https://eduflowacademy.vercel.app",
      image: "/eduflow.jpg"
    },
    {
      title: "Vibly Chat",
      desc: "A privacy-first, real-time messaging platform for Web and Android featuring on-device End-to-End Encryption (ECDH P-256 / AES-256-GCM), 24-hour auto-deleting chats and stories, group chats with admin controls, voice notes, and a React Native + Expo Android app with OTA updates.",
      tech: ["PHP", "PostgreSQL", "React Native", "Expo", "Pusher", "Web Crypto"],
      live: "https://vibly-chat.vercel.app/",
      apk: "https://vibly-chat.vercel.app/download-app",
      image: "/vibly.png"
    },
    {
      title: "AgilePlatform — Multi-Tenant SaaS",
      desc: "An enterprise-grade, multi-tenant agile project management and issue-tracking platform built for high-performance software engineering teams. Designed with strict cryptographic tenant isolation, customizable Kanban boards, sprint lifecycle management, burndown analytics, tamper-proof audit trails, outbound HMAC-SHA256 signed webhooks, automated transactional email invitations, and a dual-currency (USD $ / INR ₹) Stripe billing engine.",
      tech: ["Python", "Django", "React", "PostgreSQL", "Celery", "Stripe"],
      github: "https://github.com/thomas2570/fullstack-internship-projects/tree/main/FS-04",
      live: "https://agileplatform-snowy.vercel.app/",
      image: "/agileplatform.png"
    },
    {
      title: "Valenzy",
      desc: "An interactive chemistry learning platform featuring 118 detailed elements, 3D atomic structures and molecule builder, a virtual chemistry lab, chemical equation balancing, molar mass & gas laws calculators, quizzes, and leaderboards.",
      tech: ["React", "Three.js", "Tailwind CSS", "Firebase", "Supabase", "Vite"],
      github: "https://github.com/thomas2570/Valenzy",
      live: "https://valenzy.vercel.app/",
      image: "/valenzy.png"
    }
  ];

  return (
    <section id="projects" className="py-24 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">Featured Work</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Here are a few projects I've worked on recently.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 flex flex-col h-full ${idx === projects.length - 1 && projects.length % 2 !== 0 ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto w-full' : ''}`}
            >
              {/* Project Image */}
              <div className="w-full h-48 md:h-56 bg-[#121212] rounded-xl mb-6 overflow-hidden relative border border-white/5 group-hover:border-white/20 transition-colors">
                <img 
                  src={project.image} 
                  alt={`${project.title} UI`} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                  {project.github && (
                    <a href={project.github} title="View Source on GitHub" aria-label="View Source on GitHub" className="w-12 h-12 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110" target="_blank" rel="noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} title="Visit Website" aria-label="Visit Website" className="w-12 h-12 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110" target="_blank" rel="noreferrer">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                  {project.apk && (
                    <a href={project.apk} title="Download APK" aria-label="Download APK" className="w-12 h-12 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110" target="_blank" rel="noreferrer">
                      <Download className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gray-300 transition-colors">{project.title}</h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.desc}
              </p>

              <ul className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, i) => (
                  <li key={i} className="font-sans text-xs text-gray-300 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    {tech}
                  </li>
                ))}
              </ul>

              {project.apk && (
                <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-white/10">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-black bg-white rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Visit Website
                    </a>
                  )}
                  <a
                    href={project.apk}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-white/5 border border-white/15 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download APK
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex justify-center"
        >
          <a 
            href="https://github.com/thomas2570" 
            target="_blank" 
            rel="noreferrer" 
            className="group flex items-center gap-2.5 px-8 py-3.5 text-sm font-medium text-white bg-transparent border border-white/10 rounded-full hover:bg-white/5 transition-all"
          >
            Explore More on GitHub
            <Github className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
