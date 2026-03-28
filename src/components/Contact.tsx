import { motion } from 'motion/react';
import { Send, Mail, MapPin, Quote, Github, Linkedin, Instagram } from 'lucide-react';
import { ShineBorder } from './ui/ShineBorder';
import { RainbowButton } from "./ui/RainbowButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';


const AuroraCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative h-full min-h-[400px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-black/40 p-8 md:p-12 backdrop-blur-xl group"
    >
      {/* Aurora Background Animation */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[#050505]" />
        <div className="absolute -inset-[100%] opacity-50">
          <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-[#7a0c0c] blur-[120px] animate-aurora mix-blend-screen" />
          <div className="absolute top-1/2 right-1/4 h-[400px] w-[400px] rounded-full bg-[#2a0f1f] blur-[100px] animate-aurora [animation-delay:2s] mix-blend-screen" />
          <div className="absolute bottom-1/4 left-1/2 h-[600px] w-[600px] rounded-full bg-[#1a0a0a] blur-[150px] animate-aurora [animation-delay:4s] mix-blend-screen" />
        </div>
        {/* Grain/Noise Overlay */}
        <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="relative flex h-full flex-col justify-between">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Quote className="h-10 w-10 text-accent/60" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-light leading-relaxed text-white/90 md:text-3xl"
          >
            "Creating moments that connect, not just impress."
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="space-y-1"
        >
          <h4 className="text-xl font-bold tracking-tight text-white">Dharnish B</h4>
          <p className="text-sm font-medium uppercase tracking-widest text-white/40">SOFTWARE ENGINEER</p>
        </motion.div>
      </div>

      {/* Subtle Floating Animation Effect */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-10 right-10 h-32 w-32 rounded-full bg-accent/5 blur-3xl"
      />
    </motion.div>
  );
};

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      

      <div className="mx-auto max-w-[1400px] w-full px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20 text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-[0.4em] text-accent"
          >
            Get In Touch
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
          >
            CONTACT
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Side: Aurora Card */}
          <div className="w-full h-full">
            <AuroraCard />
          </div>

          {/* Right Side: Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="w-full h-full"
          >
            <Card className="relative group h-full overflow-visible rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-black via-black to-[#1a0a0a]">
              <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-red-600/10 via-red-900/10 to-red-600/10 blur-2xl opacity-40" />
              {/* Shine Border Animation */}
              <ShineBorder 
                borderRadius={32}
                duration={8} 
                className="opacity-40 group-hover:opacity-80 transition-opacity duration-500"
              />

              {/* Vignette Effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

              <CardHeader className="relative z-10 p-8 md:p-12 pb-0">
                <CardTitle className="text-3xl font-bold tracking-tight">Send a Message</CardTitle>
                <CardDescription className="text-white/40">
                  Fill out the form below and I'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>

              <CardContent className="relative z-10 p-8 md:p-12 pt-8">
                <form className="space-y-8">
                  <div className="space-y-6">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className="flex flex-col space-y-2"
                    >
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="SPIDERMAN"
                        className="bg-white/[0.03] border-white/5 focus:scale-[1.01] focus:bg-white/[0.05]"
                      />
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="flex flex-col space-y-2"
                    >
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="spiderman@gmail.com"
                        className="bg-white/[0.03] border-white/5 focus:scale-[1.01] focus:bg-white/[0.05]"
                      />
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.55 }}
                      className="flex flex-col space-y-2"
                    >
                      <Label htmlFor="company">Company (Optional)</Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="stark industries"
                        className="bg-white/[0.03] border-white/5 focus:scale-[1.01] focus:bg-white/[0.05]"
                      />
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                      className="flex flex-col space-y-2"
                    >
                      <Label htmlFor="message">Message</Label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Tell me about your project..."
                        className="flex w-full rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-4 text-sm text-white placeholder:text-white/20 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50 focus:scale-[1.01] focus:bg-white/[0.05] transition-all duration-300 resize-none"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                  >
                    <RainbowButton className="w-full rounded-full">
  Send Message
</RainbowButton>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Bottom Social Links */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {[
            { Icon: Mail,      label: 'Email',     value: 'dharnish2005b@email.com',          href: 'mailto:dharnish2005b@email.com' },
            { Icon: MapPin,    label: 'Location',  value: 'India',                        href: '#' },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex items-center space-x-4 group cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <item.Icon className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">{item.label}</span>
                <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{item.value}</span>
              </div>
            </motion.a>
          ))}

          {/* Social Platform Buttons */}
          {[
            { Icon: Github,    label: 'GitHub',    href: 'https://github.com/dharnish2582' },
            { Icon: Linkedin,  label: 'LinkedIn',  href: 'https://www.linkedin.com/in/dharnish-b-d25112005' },
            { Icon: Instagram, label: 'Instagram', href: '#' },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.0 + i * 0.1 }}
              className="group flex flex-col items-center gap-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_0_20px_rgba(180,0,0,0.4)]">
                <item.Icon className="h-5 w-5" />
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-white/30 group-hover:text-accent transition-colors">{item.label}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
