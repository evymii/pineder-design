import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react";
import { useState, useEffect } from "react";

export function Hero() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      if (typeof window !== "undefined") {
        const savedDarkMode = localStorage.getItem("pico-dark-mode");
        setIsDarkMode(savedDarkMode === "true");
      }
    };

    // Initial check
    checkDarkMode();

    // Listen for storage changes (when theme is toggled)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "pico-dark-mode") {
        checkDarkMode();
      }
    };

    // Set up periodic check for theme changes
    const interval = setInterval(checkDarkMode, 1000);

    // Add event listeners
    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageChange);
    }

    // Cleanup
    return () => {
      clearInterval(interval);
      if (typeof window !== "undefined") {
        window.removeEventListener("storage", handleStorageChange);
      }
    };
  }, []);

  // Text color based on theme mode
  const textColor = isDarkMode ? "text-white" : "text-black";
  const mutedTextColor = isDarkMode ? "text-gray-300" : "text-gray-600";

  const floatingIcons = [
    { icon: Sparkles, color: "var(--pico-primary)", delay: 0, x: 20, y: 30 },
    {
      icon: TrendingUp,
      color: "var(--pico-secondary)",
      delay: 0.5,
      x: -30,
      y: 20,
    },
    { icon: Users, color: "var(--pico-accent)", delay: 1, x: 40, y: -20 },
  ];

  return (
    <section
      className={`relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-16 ${
        isDarkMode ? "bg-black" : "hero-gradient"
      }`}
    >
      {/* Background gradient - only in light mode */}
      {!isDarkMode && <div className="absolute inset-0 hero-gradient" />}

      {/* Floating background elements */}
      <div className="absolute inset-0">
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: `${20 + index * 30}%`,
              top: `${30 + index * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div
              className="flex items-center justify-center w-12 h-12 rounded-full glass-light opacity-30"
              style={{ backgroundColor: `${item.color}15` }}
            >
              <item.icon className="w-6 h-6" style={{ color: item.color }} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Sparkle accent */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
            className="flex items-center justify-center"
          >
            <div className="flex items-center px-4 py-2 space-x-2 rounded-full glass-light">
              <Sparkles className="w-4 h-4 text-[var(--pico-primary)]" />
              <span className={`text-sm ${mutedTextColor}`}>
                Where potential grows
              </span>
              <Sparkles className="w-4 h-4 text-[var(--pico-secondary)]" />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            <h1
              className={`text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl ${textColor}`}
            >
              Your Growth
              <br />
              <span className="bg-gradient-to-r from-[var(--pico-primary)] via-[var(--pico-secondary)] to-[var(--pico-accent)] bg-clip-text text-transparent">
                Journey Begins
              </span>
            </h1>

            <motion.p
              className={`max-w-2xl mx-auto text-lg leading-relaxed sm:text-xl ${mutedTextColor}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Find your zone, sharpen your tone — with mentors that help you
              blossom like a pinecone.
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[var(--pico-secondary)] to-[var(--pico-accent)] text-white hover:bg-black hover:text-transparent hover:bg-gradient-to-r hover:from-[var(--pico-secondary)] hover:to-[var(--pico-accent)] hover:bg-clip-text glow-hover rounded-2xl border-0 px-8 py-6 text-lg group transition-all duration-300"
            >
              Start Growing Today
              <motion.div
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </Button>

            <Button
              size="lg"
              variant="ghost"
              className={`${textColor} hover:text-[var(--pico-secondary)] hover:bg-transparent glow-hover rounded-2xl px-8 py-6 text-lg border border-foreground/20`}
            >
              Explore Mentors
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid max-w-lg grid-cols-3 gap-8 pt-12 mx-auto"
          >
            {[
              { number: "5k+", label: "Mentees" },
              { number: "100+", label: "Mentors" },
              { number: "95%", label: "Success Rate" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <div className={`text-2xl font-bold ${textColor}`}>
                  {stat.number}
                </div>
                <div className={`text-sm ${mutedTextColor}`}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
