'use client'

import Lanyard from "./components/Lanyard/Lanyard"
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import { motion } from "framer-motion";
import { Menu, X, Rocket, ChevronDown, Linkedin, Github, Mail, Send } from "lucide-react"; // Import Ikon
import LogoLoop from "./components/LogoLoop/LogoLoop";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

// --- KONSTANTA ---
// Ganti dengan nomor WhatsApp Anda (Gunakan format internasional tanpa tanda + atau 0 di depan, contoh: 6281234567890)
const WHATSAPP_NUMBER = "6281234567890"; // GANTI NOMOR INI!
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Egi%2C%20saya%20tertarik%20dengan%20portfolio%20Anda.`;

export default function Home() {
  const handleAnimationComplete = () => {
    // console.log('All letters have animated!'); // Dihilangkan agar console lebih bersih
  };

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  ];

  // Alternative with image sources
  const imageLogos = [
    { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
    { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
    { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#0E0F1A] via-[#101828] to-[#0B0C14] text-white relative scroll-smooth">
      {/* Glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_60%)] pointer-events-none" />

      {/* === TOP NAVIGATION (New Component Needed for mobile menu) === */}
      <nav className="sticky top-0 z-50 backdrop-blur-sm bg-[#0E0F1A]/70 shadow-lg shadow-black/20">
        <div className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent flex items-center gap-2">
            <Rocket className="w-5 h-5 text-cyan-400" /> EGI.DEV
          </a>
          <div className="hidden lg:flex gap-8">
            {navItems.map(item => (
              <a key={item.name} href={item.href} className="text-gray-300 hover:text-cyan-400 transition-colors font-medium">
                {item.name}
              </a>
            ))}
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 px-4 py-2 text-sm bg-green-600 hover:bg-green-700 rounded-full font-semibold transition-all shadow-md shadow-green-700/50"
          >
            <Send className="w-4 h-4" /> Chat via WA
          </a>
          {/* Mobile Menu Button (Toggle state not implemented here) */}
          <button className="lg:hidden text-gray-300">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* === HERO SECTION === */}
      <section id="home" className="container mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 md:px-12 relative z-10 pt-20 lg:pt-0">
        <div className="flex flex-col gap-8 max-w-xl">
          <AnimatedContent
            distance={150}
            direction="horizontal"
            duration={1.2}
            ease="bounce.out"
            initialOpacity={0.2}
            animateOpacity
            scale={1.05}
            threshold={0.2}
            delay={0.3}
          >
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                I'm Ready For&nbsp;
              </h1>
              <RotatingText 
                texts={['Web Development', 'Android Dev.', 'Desktop Dev.', 'AI Development']}
                mainClassName="px-3 bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 text-black py-1 rounded-lg text-2xl sm:text-3xl font-bold inline-flex transition-all"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
              />
            </div>
          </AnimatedContent>

          <div className="flex flex-col items-start gap-1">
            <SplitText
              text="I'm Egi Rialdi Septiana"
              className="text-5xl sm:text-7xl font-bold leading-tight"
              delay={50}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              onLetterAnimationComplete={handleAnimationComplete}
            />
            <SplitText
              text="Full Stack Developer"
              className="text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent leading-tight"
              delay={75}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              onLetterAnimationComplete={handleAnimationComplete}
            />
          </div>

          <BlurText 
            text="Software Engineer with over 4 years of experience building scalable applications, leading teams, and designing user-focused digital products. Let's build something amazing together."
            delay={50}
            animateBy="words"
            direction="top"
            className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl"
          />

          <div className="flex gap-4 mt-6">
            <motion.a
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(34,211,238,0.5)" }}
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-sky-400 text-black font-semibold rounded-xl transition-all flex items-center gap-2"
            >
              View My Work
              <ChevronDown className="w-4 h-4" />
            </motion.a>

            {/* Tombol Contact Me diganti menjadi Contact Me via WA */}
            <motion.a
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(16,185,129,0.5)" }}
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-green-500 text-green-400 font-semibold rounded-xl hover:bg-green-500/10 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Chat via WA
            </motion.a>
          </div>
        </div>

        <div className="hidden lg:block">
          {/* Pastikan komponen Lanyard bekerja dengan baik dan visualnya menarik */}
          <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} /> 
        </div>

        {/* Scroll Down Indicator */}
        <motion.a 
            href="#experience"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-400 hidden lg:flex flex-col items-center p-2"
        >
            <p className="text-xs tracking-widest uppercase">Scroll</p>
            <ChevronDown className="w-6 h-6" />
        </motion.a>
      </section>

      {/* === EXPERIENCE TIMELINE === */}
      <section id="experience" className="py-24 bg-[#121826]/60 relative overflow-hidden">
        <div className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-cyan-400 to-transparent h-full opacity-40 -translate-x-1/2" />
        <div className="container mx-auto px-6 md:px-12 relative">
          <h2 className="text-4xl font-bold text-cyan-400 mb-16 text-center">Experience Journey</h2>
          
          <div className="relative flex flex-col gap-16 max-w-3xl mx-auto">
            {[
              { year: "2024 - Present", title: "Senior Software Engineer", company: "Company X", desc: "Leading the development of enterprise-grade systems, designing scalable Microservices backend, and mentoring junior developers." },
              { year: "2022 - 2024", title: "Full Stack Developer", company: "Company Y", desc: "Developed internal applications with Next.js and PostgreSQL. Led a project to migrate from Monolith to Microservices. Improved performance and optimized database queries." },
              { year: "2020 - 2022", title: "Frontend Developer", company: "Company Z", desc: "Built responsive web applications using React and TailwindCSS. Collaborated with designers to deliver pixel-perfect UI." },
            ].map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true, amount: 0.5 }}
                whileHover={{ scale: 1.03, boxShadow: "0px 0px 30px rgba(34,211,238,0.2)" }}
                className={`relative p-6 bg-[#162030] rounded-xl shadow-xl transition-all ${i % 2 === 0 ? 'pr-12' : 'pl-12 text-right'}`}
              >
                <div className={`absolute w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)] top-8 ${i % 2 === 0 ? '-left-10' : '-right-10'}`} />
                <div className={`absolute w-2 h-full bg-cyan-400/30 -z-10 top-0 ${i % 2 === 0 ? '-left-8' : '-right-8'}`} />

                <h3 className="text-2xl font-extrabold text-cyan-300">{exp.title}</h3>
                <p className="text-base text-indigo-400 font-medium">{exp.company}</p>
                <p className="text-sm text-gray-400">{exp.year}</p>
                <p className={`mt-3 text-gray-300 ${i % 2 !== 0 ? 'text-right' : ''}`}>{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === CONTACT SECTION (New) === */}
      <section id="contact" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl font-bold text-indigo-400 mb-4">Let's Connect & Build</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Punya ide proyek? Ingin membahas teknologi terbaru? Jangan ragu untuk menghubungi saya.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            {/* WhatsApp Link */}
            <motion.a
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(16,185,129,0.5)" }}
              whileTap={{ scale: 0.95 }}
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-700/30"
            >
              <Send className="w-5 h-5" /> Chat via WhatsApp
            </motion.a>

            {/* Email Link */}
            <motion.a
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(251,191,36,0.5)" }}
              whileTap={{ scale: 0.95 }}
              href="mailto:your.email@example.com" // GANTI EMAIL INI!
              className="flex items-center gap-3 px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-black font-bold rounded-xl transition-all shadow-lg shadow-yellow-700/30"
            >
              <Mail className="w-5 h-5" /> Email Saya
            </motion.a>
          </div>

          <div className="flex justify-center gap-8 mt-12 text-gray-400">
            <motion.a
              whileHover={{ scale: 1.2, color: '#3b82f6' }} // Blue for LinkedIn
              href="https://linkedin.com/in/youreggirialdi" // GANTI LINK INI!
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-7 h-7" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: '#9ca3af' }} // Gray for GitHub
              href="https://github.com/youreggirialdi" // GANTI LINK INI!
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-7 h-7" />
            </motion.a>
          </div>
        </div>
      </section>

      <div style={{ height: '100px', position: 'relative', overflow: 'hidden'}}>
          <LogoLoop
            logos={techLogos}
            speed={100}
            direction="left"
            logoHeight={48}
            gap={40}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
        </div>

      {/* === FOOTER === */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t border-white/10">
        © {new Date().getFullYear()} Egi Rialdi — Crafted with 💙 using Next.js & Framer Motion
      </footer>
    </main>
  );
}