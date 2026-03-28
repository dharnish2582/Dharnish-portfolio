import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const y = useTransform(scrollY, [0, 100], [-20, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
      className={cn(
        'fixed top-0 left-0 z-50 w-full transition-all duration-500',
        scrolled ? 'py-5' : 'py-10'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <a href="#home" className="group relative flex items-center space-x-2">
          <div className="h-10 w-10 rounded-full border border-accent/30 bg-accent/10 transition-all group-hover:border-accent group-hover:bg-accent/20" />
          <span className="text-2xl font-bold tracking-tighter text-white">
            PORTFOLIO<span className="text-accent">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center space-x-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "relative text-[12px] font-bold uppercase tracking-widest transition-all duration-300",
                link.name === 'Contact' 
                  ? "rounded-full border border-accent/50 px-7 py-3 text-white hover:bg-accent hover:shadow-[0_0_20px_rgba(128,0,0,0.4)]" 
                  : "text-white/60 hover:text-white"
              )}
            >
              {link.name}
              {link.name !== 'Contact' && (
                <motion.div
                  className="absolute -bottom-1 left-0 h-[1px] w-0 bg-accent"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button Placeholder */}
        <div className="md:hidden">
          <button className="text-white/60 hover:text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Glassmorphism Background */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 -z-10 bg-background/80 backdrop-blur-xl border-b border-white/5"
      />
    </motion.nav>
  );
}
