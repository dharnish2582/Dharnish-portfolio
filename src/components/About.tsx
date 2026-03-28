import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { Globe, Brain, Gamepad2, Smartphone, ShieldCheck, Award } from 'lucide-react';
import ProfileCard from './ui/ProfileCard';
import SpotlightCard from './ui/SpotlightCard';
import { useOutsideClick } from '../hooks/use-outside-click';
import { ExpandableCardDemo } from "./ui/CertificateModal";


const line1 = ["BUILDING", "INTELLIGENT"];
const line2 = ["SYSTEMS."];

const categories = [
  {
    title: 'Web Development',
    icon: Globe,
    description: 'Building modern, scalable web applications with cutting-edge tech.',
  },
  {
    title: 'AI/ML Development',
    icon: Brain,
    description: 'Developing intelligent systems and predictive models.',
  },
  {
    title: 'Game Development',
    icon: Gamepad2,
    description: 'Creating immersive gaming experiences.',
  },
  {
    title: 'Mobile Apps',
    icon: Smartphone,
    description: 'Building seamless cross-platform apps.',
  },
  {
    title: 'Ethical Hacking',
    icon: ShieldCheck,
    description: 'Identifying and mitigating security vulnerabilities.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 30, scale: 0.97, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 15,
      mass: 0.5,
    },
  },
};

export default function About() {
  

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 md:py-32 overflow-hidden"
    >
      {/* 🔥 SUBTLE RED AMBIENT BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-red-600/10 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 lg:pl-20 lg:pr-10">

        {/* 🔹 TOP SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-[420px_minmax(0,1fr)] gap-10 lg:gap-12 items-center">

          {/* LEFT: PROFILE CARD */}
          <div className="flex justify-center lg:justify-start">
            <ProfileCard
              avatarUrl="/images/profile.jpeg" // 🔥 PUT YOUR IMAGE
              name="DHARNISH"
              title="SOFTWARE ENGINEER"
              className="max-w-[420px]"
            />
          </div>

          {/* RIGHT: CONTENT */}
          <motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
  className="flex flex-col justify-center items-start space-y-6 lg:space-y-7 h-full w-full max-w-[1000px]"
>
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.5em] text-red-500/60">
                ABOUT ME
              </span>


<motion.h2
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight"
>
  {/* LINE 1 */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-white"
  >
    DHARNISH
  </motion.div>

  {/* LINE 2 */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2, duration: 0.6 }}
    className="flex flex-wrap gap-x-4 text-red-500"
  >
    <span>SOFTWARE</span>
    <span>ENGINEER</span>
  </motion.div>
</motion.h2>
            </div>

            <motion.p
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.8 }}
  className="w-full max-w-[1000px] text-lg text-white/80 leading-relaxed"
>
  I am currently pursuing a Bachelor of Technology in Information Technology at Sathyabama Institute of Science and Technology (2023–2027), where I am developing a strong foundation in modern computing principles. My academic journey has equipped me with knowledge in programming, data structures, algorithms, and database systems, along with practical exposure to web technologies, software engineering, and system design. Through hands-on projects and continuous learning, I have gained the ability to solve real-world problems, build scalable applications, and understand how intelligent systems can transform user experiences.
  <br /><br />
  I specialize in developing intelligent systems and modern web
  applications that solve real-world problems. My focus is on AI, performance, and immersive user experiences.
</motion.p>

<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.35, duration: 0.7 }}
  className="text-sm text-white/50 tracking-wide"
>
  🎓 B.Tech in Information Technology  
  <span className="text-white/75"> | Sathyabama University</span>
</motion.p>

            {/* 🔥 BUTTON (OUTSIDE CARD NOW) */}
            <div className="flex gap-4">
              <button className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-500 transition-all text-white font-semibold shadow-[0_0_20px_rgba(255,0,0,0.4)]">
                Contact Me
              </button>

              
            </div>
          </motion.div>
        </div>

        {/* ─── TECHNOLOGIES & CERTIFICATES ─── */}
        <div className="mt-28">

          {/* ROW HEADER */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-10 mb-8 items-end">

            {/* LEFT HEADING */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs uppercase tracking-[0.45em] text-red-500/60 mb-2 block">
                Expertise
              </span>
              <h3 className="text-3xl font-bold text-white">
                Technologies I Know
              </h3>
            </motion.div>

            {/* SPACER / DIVIDER */}
            <div className="hidden lg:block" />

            {/* RIGHT HEADING */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-xs uppercase tracking-[0.45em] text-red-500/60 mb-2 block">
                Achievements
              </span>
              <h3 className="text-3xl font-bold text-white">
                Certificates
              </h3>
            </motion.div>
          </div>

          {/* ROW CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-10 items-start">

            {/* LEFT SIDE – SKILL CARDS */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-4 w-full"
            >
              {/* BIG cards – ALL CATEGORIES */}
              {categories.map((cat) => (
                <motion.div key={cat.title} variants={itemVariants}>
                  <div className="flex items-center gap-5 px-6 py-5 rounded-2xl bg-black/60 border border-white/10 hover:border-red-500/50 hover:bg-red-500/5 transition-all group">
                    <div className="h-14 w-14 flex-shrink-0 flex items-center justify-center rounded-xl bg-red-500/15 text-red-400 group-hover:bg-red-500/25 transition-all">
                      <cat.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <span className="text-base font-semibold text-white block">
                        {cat.title}
                      </span>
                      <span className="text-sm text-white/50 mt-1 block leading-snug">
                        {cat.description}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CENTER RED LINE */}
            <div className="hidden lg:block w-px self-stretch bg-gradient-to-b from-transparent via-red-500 to-transparent opacity-60" />

            {/* RIGHT SIDE – CERTIFICATE BUTTONS */}
            <motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="w-full"
>
  <ExpandableCardDemo />
</motion.div>

          </div>
        </div>

      </div>

      
    </section>
  );
}