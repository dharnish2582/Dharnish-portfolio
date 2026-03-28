import { motion } from 'motion/react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { PinContainer } from './ui/3d-pin';


const projects = [
  {
    title: "WAVENET",
    category: 'Web Application',
    image: '/images/wavenet.png',
    description: 'A social media platform for shareing stories and photos and connect with strangers',
    tech: ['React', 'Tailwind', 'Supabase'],
    liveUrl: 'https://wave-net.vercel.app',
    githubUrl: 'https://github.com/dharnish2582/WaveNet',
  },
  {
    title: "AI-E-CART",
    category: 'Mobile App',
    image: '/images/ai-e-cart.jpeg',
    description: 'AI-Powered e-commerce platform for personalized shopping experiences.',
    tech: ['Flutter', 'Supabase', 'Machine Learning'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'HOSPITAL AI',
    category: 'Agentic AI',
    image: '/images/hospital.png',
    description: 'AI Hospital system for smart triage and resource allocation',
    tech: ['Three.js', 'Python', 'scikit-learn', 'React'],
    liveUrl: '#',
    githubUrl: 'https://github.com/dharnish2582/ai-hospital-triage-system',
  },
  {
    title: 'HORROR GAME',
    category: 'Game Development',
    image: '/images/horror.png',
    description: 'A 3D horror game built in Unity, featuring atmospheric environments and immersive gameplay.',
    tech: ['C#', '3D Models'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'HEALTHCARE',
    category: 'AI/ML',
    image: '/images/healthcare.png',
    description: 'An AI-powered web application that predicts patient health conditions and analyzes medical histories to suggest best solutions',
    tech: ['PyTorch', 'React', 'GLSL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'ELECTRO AI',
    category: 'AI/ML',
    image: '/images/electric.png',
    description: 'An AI-powered software that can detect electrical outages and predict its impact',
    tech: ['XGBoost', 'scikit-learn', 'FastAPI'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1], // Standard easeOut cubic bezier
    },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-20 md:py-32 overflow-hidden">
      {/* Background Glows */}
      

      <div className="mx-auto max-w-[1400px] w-full px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-accent">
              Portfolio
            </h2>
            <h3 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              PROJECTS
            </h3>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl text-lg font-light leading-relaxed text-white/60"
          >
            Turning ideas into scalable solutions,
through design, code, and intelligent systems.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.title} 
              variants={itemVariants}
              className="flex items-center justify-center h-[32rem] md:h-[34rem] w-full"
            >
              <PinContainer
                title={project.title}
                href={project.liveUrl.startsWith('http') ? project.liveUrl : undefined}
              >
                <div className="flex flex-col p-4 w-[20rem] sm:w-[24rem] h-[22rem]">
                  <h3 className="pb-2 font-bold text-base text-white leading-snug line-clamp-2">
                    {project.title}
                  </h3>
                  <div className="text-base !m-0 !p-0 font-normal">
                    <span className="text-slate-500">
                      {project.description}
                    </span>
                  </div>
                  <div className="flex flex-1 w-full rounded-lg mt-4 overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl.startsWith('http') ? project.liveUrl : `https://${project.liveUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-red-600/20 text-red-400 hover:bg-red-600/30 transition"
                      >
                        Live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition"
                      >
                        Code <Github className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </PinContainer>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <button className="group relative flex items-center space-x-4 px-10 py-5 text-xs font-bold uppercase tracking-[0.3em] text-white">
            <span className="relative z-10">Explore Full Archive</span>
            <div className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/5 transition-all group-hover:border-accent/50 group-hover:bg-accent/10" />
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
