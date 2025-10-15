'use client'

import Lanyard from "./components/Lanyard/Lanyard"
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";
import { motion } from "framer-motion";

export default function Home() {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-[#0E0F1A] via-[#101828] to-[#0B0C14] text-white relative scroll-smooth">
      {/* Glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_60%)] pointer-events-none" />

      {/* === HERO SECTION === */}
      <section id="home" className="container mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 md:px-12 relative z-10">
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
                texts={['Web Development', 'Android Development', 'Desktop Development', 'AI Development']}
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
              className="text-5xl sm:text-6xl font-bold leading-tight"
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
              className="text-5xl sm:text-6xl font-semibold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent"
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

          <div className="flex gap-4 mt-4">
            <motion.a
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(34,211,238,0.5)" }}
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-sky-400 text-black font-semibold rounded-xl transition-all"
            >
              View My Work
            </motion.a>

            <motion.a
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(165,180,252,0.4)" }}
              href="#contact"
              className="px-6 py-3 border border-indigo-400 text-indigo-400 font-semibold rounded-xl hover:bg-indigo-400/10 transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </div>

        <div className="hidden lg:block">
          <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} />
        </div>
      </section>

      {/* === EXPERIENCE TIMELINE === */}
      <section id="experience" className="py-24 bg-[#121826]/60 relative overflow-hidden">
        <div className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-cyan-400 to-transparent h-full opacity-40 -translate-x-1/2" />
        <div className="container mx-auto px-6 md:px-12 relative">
          <h2 className="text-4xl font-bold text-cyan-400 mb-16 text-center">Experience Journey</h2>
          
          <div className="relative flex flex-col gap-16 max-w-3xl mx-auto">
            {[
              { year: "2024 - Present", title: "Senior Software Engineer", desc: "Leading the development of enterprise-grade systems, designing scalable backend, and mentoring junior developers." },
              { year: "2022 - 2024", title: "Full Stack Developer", desc: "Developed internal applications with Next.js and PostgreSQL. Improved performance and optimized database queries." },
              { year: "2020 - 2022", title: "Frontend Developer", desc: "Built responsive web applications using React and TailwindCSS. Collaborated with designers to deliver pixel-perfect UI." },
            ].map((exp, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="relative pl-10 border-l-2 border-cyan-400/30 hover:border-cyan-400 transition-all"
              >
                <div className="absolute -left-[9px] top-2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
                <h3 className="text-2xl font-semibold text-cyan-300">{exp.title}</h3>
                <p className="text-sm text-gray-400">{exp.year}</p>
                <p className="mt-2 text-gray-300">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Egi Rialdi — Crafted with 💙 using Next.js & Framer Motion
      </footer>
    </main>
  );
}
