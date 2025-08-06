import { motion } from "framer-motion";
import { Card } from "./ui/card";
import {
  Users,
  Target,
  TrendingUp,
  MessageCircle,
  Calendar,
  Award,
  Lightbulb,
  Zap,
} from "lucide-react";
import { useState, useEffect } from "react";

export function Features() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      if (typeof window !== 'undefined') {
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
    if (typeof window !== 'undefined') {
      window.addEventListener("storage", handleStorageChange);
    }

    // Cleanup
    return () => {
      clearInterval(interval);
      if (typeof window !== 'undefined') {
        window.removeEventListener("storage", handleStorageChange);
      }
    };
  }, []);

  // Text color based on theme mode
  const textColor = isDarkMode ? "text-white" : "text-black";
  const mutedTextColor = isDarkMode ? "text-gray-300" : "text-gray-600";

  const features = [
    {
      icon: Users,
      title: "Expert Matching",
      description:
        "Get paired with mentors who align with your goals and industry experience.",
      color: "var(--pico-primary)",
      delay: 0.1,
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description:
        "Set clear objectives and track your progress with personalized milestones.",
      color: "var(--pico-secondary)",
      delay: 0.2,
    },
    {
      icon: MessageCircle,
      title: "Direct Communication",
      description:
        "Connect through secure messaging, video calls, and collaborative tools.",
      color: "var(--pico-accent)",
      delay: 0.3,
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description:
        "Book sessions that fit your timeline with integrated calendar management.",
      color: "var(--pico-primary)",
      delay: 0.4,
    },
    {
      icon: TrendingUp,
      title: "Progress Analytics",
      description:
        "Visualize your growth journey with detailed insights and feedback.",
      color: "var(--pico-secondary)",
      delay: 0.5,
    },
    {
      icon: Award,
      title: "Achievement System",
      description:
        "Celebrate milestones and unlock new opportunities as you grow.",
      color: "var(--pico-accent)",
      delay: 0.6,
    },
  ];

  return (
    <section className={`py-24 ${isDarkMode ? "bg-black" : "hero-gradient"}`}>
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <Lightbulb className="w-6 h-6 text-[var(--pico-primary)] mr-2" />
            <span
              className={`text-sm tracking-wider uppercase ${mutedTextColor}`}
            >
              Features
            </span>
          </div>
          <h2
            className={`mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl ${textColor}`}
          >
            Everything You Need to
            <span className="block bg-gradient-to-r from-[var(--pico-primary)] via-[var(--pico-secondary)] to-[var(--pico-accent)] bg-clip-text text-transparent">
              Bloom & Grow
            </span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${mutedTextColor}`}>
            Our platform provides all the tools and connections you need to
            accelerate your professional development.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: feature.delay,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 400, damping: 17 },
              }}
            >
              <Card className="h-full p-8 transition-all duration-300 border-0 shadow-lg glass-light rounded-3xl hover:shadow-xl group">
                <div className="space-y-6">
                  {/* Icon */}
                  <motion.div
                    className="flex items-center justify-center transition-transform duration-300 w-14 h-14 rounded-2xl group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                      border: `1px solid ${feature.color}30`,
                    }}
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <feature.icon
                      className="w-7 h-7"
                      style={{ color: feature.color }}
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3
                      className={`text-xl font-semibold transition-colors ${textColor} group-hover:${textColor}`}
                    >
                      {feature.title}
                    </h3>
                    <p className={`leading-relaxed ${mutedTextColor}`}>
                      {feature.description}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <motion.div
                    className="w-8 h-1 transition-opacity duration-300 rounded-full opacity-0 group-hover:opacity-100"
                    style={{ backgroundColor: feature.color }}
                    initial={{ width: 0 }}
                    whileHover={{ width: 32 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center px-6 py-3 space-x-2 rounded-full glass-light">
            <Zap className="w-5 h-5 text-[var(--pico-accent)]" />
            <span className={textColor}>Ready to unlock your potential?</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
