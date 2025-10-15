'use client'
import Lanyard from "./components/Lanyard/Lanyard"
import RotatingText from "./components/RotatingText/RotatingText";
import SplitText from "./components/SplitText/SplitText";
import BlurText from "./components/BlurText/BlurText";
import AnimatedContent from "./components/AnimatedContent/AnimatedContent";

export default function Home() {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0F172A] text-white relative scroll-smooth">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* === HERO SECTION === */}
      <section id="home" className="container mx-auto flex flex-col lg:flex-row items-center justify-between h-screen px-6 md:px-12 relative z-10">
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
                mainClassName="px-3 bg-cyan-300 text-black py-1 rounded-lg text-2xl sm:text-3xl font-bold inline-flex transition-all"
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
              className="text-5xl sm:text-6xl font-semibold text-cyan-400"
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
            text="A passionate software engineer from Indonesia with over 4 years of experience. I craft scalable, elegant, and high-performance solutions — from web to mobile and AI-powered applications."
            delay={50}
            animateBy="words"
            direction="top"
            className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl"
          />

          <div className="flex gap-4 mt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-cyan-400 text-black font-semibold rounded-xl hover:bg-cyan-300 transition-all"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-xl hover:bg-cyan-400/10 transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="hidden lg:block">
          <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} />
        </div>
      </section>

      {/* === ABOUT SECTION === */}
      <section id="about" className="py-24 container mx-auto px-6 md:px-12">
        <AnimatedContent direction="vertical" distance={150} duration={1}>
          <h2 className="text-4xl font-bold mb-8 text-cyan-400">About Me</h2>
          <BlurText
            text="I'm a dedicated Full Stack Developer who loves transforming ideas into digital experiences. My focus lies in creating efficient backend logic, designing intuitive UI, and ensuring smooth integration between systems."
            animateBy="words"
            className="text-lg text-gray-300 max-w-3xl"
          />
        </AnimatedContent>
      </section>

      {/* === SKILLS SECTION === */}
      <section id="skills" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6 md:px-12">
          <AnimatedContent direction="vertical" distance={150} duration={1}>
            <h2 className="text-4xl font-bold mb-12 text-cyan-400 text-center">Skills & Expertise</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-center">
              {['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Prisma', 'TailwindCSS', 'Socket.io', 'AI Integration'].map((skill) => (
                <div
                  key={skill}
                  className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all"
                >
                  <p className="text-xl font-semibold">{skill}</p>
                </div>
              ))}
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* === PROJECTS SECTION === */}
      <section id="projects" className="py-24 container mx-auto px-6 md:px-12">
        <AnimatedContent direction="vertical" distance={150} duration={1}>
          <h2 className="text-4xl font-bold mb-12 text-cyan-400 text-center">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-slate-800/40 border border-slate-700 hover:border-cyan-400 transition-all"
              >
                <h3 className="text-2xl font-semibold mb-3">Project Title {i}</h3>
                <p className="text-gray-400 mb-4">
                  A brief description about what this project does, its tech stack, and your role.
                </p>
                <a
                  href="#"
                  className="text-cyan-400 hover:underline"
                >
                  View Details →
                </a>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </section>

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <AnimatedContent direction="vertical" distance={150} duration={1}>
            <h2 className="text-4xl font-bold mb-6 text-cyan-400">Let's Work Together</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
              Have a project in mind or want to collaborate? Feel free to reach out — I'm always open to new opportunities and challenges.
            </p>
            <a
              href="mailto:egirialdi@gmail.com"
              className="px-8 py-4 bg-cyan-400 text-black font-semibold rounded-xl hover:bg-cyan-300 transition-all"
            >
              Say Hello
            </a>
          </AnimatedContent>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Egi Rialdi — Built with ❤️ using Next.js
      </footer>
    </main>
  );
}
