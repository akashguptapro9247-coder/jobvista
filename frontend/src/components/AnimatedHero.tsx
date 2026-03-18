import React, { useEffect, useMemo, useState } from "react";
import { Search, Briefcase, MoveRight, Rocket, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const popularCategories = ["Frontend", "Backend", "Design", "Product", "Engineering"];

const AnimatedHero: React.FC = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions: ISourceOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "grab",
          },
        },
        modes: {
          push: {
            quantity: 4,
          },
          grab: {
            distance: 200,
            links: {
              opacity: 0.5,
            },
          },
        },
      },
      particles: {
        color: {
          value: "#6366f1",
        },
        links: {
          color: "#6366f1",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 1,
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 80,
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  const floatingIcons = [
    { Icon: Briefcase, top: "20%", left: "15%", delay: 0 },
    { Icon: Rocket, top: "25%", left: "80%", delay: 1 },
    { Icon: FileText, top: "70%", left: "20%", delay: 2 },
    { Icon: Search, top: "65%", left: "75%", delay: 3 },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 flex flex-col items-center justify-center pt-20 px-4">
      {init && (
        <Particles
          id="tsparticles"
          className="absolute inset-0 z-0"
          options={particlesOptions}
        />
      )}

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, top, left, delay }, index) => (
        <motion.div
          key={index}
          className="fixed z-10 text-indigo-500/30 hidden md:block"
          style={{ top, left }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay,
            ease: "easeInOut",
          }}
        >
          <Icon size={48} />
        </motion.div>
      ))}

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
            10,000+ opportunities updated daily
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight font-heading">
            Find Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-heading">
              Chapter
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            The world's most advanced job platform for developers, designers, and visionaries. 
            Connect with top-tier companies in a seamless, fluid experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/jobs"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/25 no-underline"
            >
              Find Jobs <MoveRight size={18} />
            </Link>
            <Link
              to="/post-job"
              className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-semibold rounded-xl transition-all no-underline"
            >
              Post a Job
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {popularCategories.map((category) => (
              <Link
                to={`/jobs?category=${category}`}
                key={category}
                className="px-6 py-2.5 rounded-full bg-slate-900/50 border border-slate-800 text-slate-400 text-sm font-medium hover:border-indigo-500 hover:text-white transition-all no-underline"
              >
                {category}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Live Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-800/50 pt-10"
        >
          {[
            { label: "Jobs Posted", value: "24.5k+" },
            { label: "Companies", value: "850+" },
            { label: "Success Stories", value: "12k+" },
            { label: "Countries", value: "45+" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Subtle Glow Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-t from-indigo-500/20 to-transparent blur-[120px] pointer-events-none z-0" />
    </div>
  );
};

export default AnimatedHero;
