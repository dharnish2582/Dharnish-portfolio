import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import ParticleSphere from './ParticleSphere';


export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll through this 300vh section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', setScrollProgress);
    return unsub;
  }, [scrollYProgress]);

  // Content fades & slides up during first 30% of scroll
  const contentOpacity = useTransform(scrollYProgress, [0, 0.30], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.30], [0, -50]);

  // Watermark fades at 40%
  const bgTextOpacity = useTransform(scrollYProgress, [0, 0.40], [1, 0]);

  // Vignette tightens as camera zooms in (stays tight through split)
  const vignetteSize = useTransform(scrollYProgress, [0, 0.55], [38, 8]);
  const vignetteBackground = useTransform(
    vignetteSize,
    (v) => `radial-gradient(ellipse at 50% 50%, transparent ${v}%, rgba(10,10,10,0.65) ${v + 25}%, rgba(10,10,10,0.97) 100%)`
  );

  // Black transition overlay — reveals at split end
  const transitionOpacity = useTransform(scrollYProgress, [0.74, 0.90], [0, 1]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative"
      style={{ height: '300vh' }}
      onMouseMove={handleMouseMove}
    >
      {/* Sticky viewport — stays fixed while body scrolls through 300vh */}
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">

        {/* ── 3D Canvas with navy background ─────────── */}
        <div className="absolute inset-0 z-0" style={{ background: '#0a0a0a' }}>
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 60 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: false }}
            >
              <color attach="background" args={['#0a0a0a']} />
              <ParticleSphere
                mouseX={mouse.x}
                mouseY={mouse.y}
                scrollProgress={scrollProgress}
              />
            </Canvas>
          </Suspense>
        </div>

        {/* ── Dynamic Vignette ─────────────────────── */}
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: vignetteBackground }}
        />

        {/* ── Red accent spotlight top-left ────────── */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at -5% -5%, rgba(180,20,20,0.18) 0%, rgba(150,10,10,0.08) 35%, transparent 65%)',
          }}
        />

        {/* ── DHARNISH Watermark ──────────────────── */}
        <motion.div
          style={{ opacity: bgTextOpacity }}
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none select-none"
        >
          <span
            className="font-black text-white uppercase"
            style={{
              fontSize: 'clamp(70px, 18vw, 240px)',
              letterSpacing: '0.3em',
              opacity: 0.04,
              filter: 'blur(3px)',
              whiteSpace: 'nowrap',
              transform: 'translateX(2%)',
            }}
          >
            DHARNISH
          </span>
        </motion.div>

        {/* ── Foreground Content ───────────────────── */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-20 flex flex-col items-center text-center px-6 pt-16"
        >



          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            className="mb-6 font-extrabold tracking-tighter leading-none"
            style={{ fontSize: 'clamp(52px, 10.5vw, 136px)' }}
          >
            <span className="text-white">CREATING THE</span>
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #ff2d2d 0%, #cc1111 40%, #ff6868 100%)',
                filter: 'drop-shadow(0 0 28px rgba(200,30,30,0.35))',
              }}
            >
              FUTURE
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="mb-12 max-w-lg text-xs font-light leading-loose text-white/35 uppercase"
            style={{ letterSpacing: '0.22em' }}
          >
            Building scalable and intelligent digital solutions
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4 sm:flex-row"
          >
            <a
              href="#projects"
              className="group flex items-center gap-2.5 rounded-full bg-accent px-9 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-accent-light hover:shadow-[0_0_35px_rgba(180,0,0,0.55)]"
            >
              <span>Explore Work</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="flex items-center rounded-full border border-white/10 bg-white/[0.03] px-9 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white/60 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
            >
              About Me
            </a>
          </motion.div>
        </motion.div>

        {/* ── Scroll hint ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.2 }}
          style={{ opacity: contentOpacity }}
          className="absolute bottom-10 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.45em] text-white/25">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4 text-white/25" />
          </motion.div>
        </motion.div>

        {/* ── Cinematic black fade — after split ────── */}
        <motion.div
          style={{ opacity: transitionOpacity }}
          className="absolute inset-0 z-30 pointer-events-none bg-background"
        />
      </div>
    </section>
  );
}
