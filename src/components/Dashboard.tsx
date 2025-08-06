import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  Calendar,
  MessageSquare,
  Star,
  TrendingUp,
  Clock,
  MapPin,
  Briefcase,
  Target,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState, useEffect } from "react";

export function Dashboard() {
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

  const mentors = [
    {
      name: "Dashnyam Baasan",
      role: "Senior Software Engineer",
      company: "Pinecone academy",
      rating: 4.9,
      sessions: 127,
      expertise: ["Product Strategy", "Leadership", "Growth"],
      location: "San Francisco",
      nextAvailable: "Tomorrow 2:00 PM",
      image: "https://avatars.githubusercontent.com/u/92835997?v=4",
    },
    {
      name: "Enerel Designer",
      role: "UI/UX Designer",
      company: "Pinecone academy",
      rating: 4.8,
      sessions: 89,
      expertise: ["System Design", "Career Growth"],
      location: "Austin",
      nextAvailable: "Today 4:30 PM",
      image: "https://avatars.githubusercontent.com/u/152155389?v=4",
    },
    {
      name: "Gereltuya Munkhzaya",
      role: "Senior Software Engineer",
      company: "Pinecone academy",
      rating: 5.0,
      sessions: 156,
      expertise: ["Data Science", "Machine Learning", "Team Leadership"],
      location: "Seattle",
      nextAvailable: "Wednesday 10:00 AM",
      image: "https://avatars.githubusercontent.com/u/70522395?v=4",
    },
  ];

  const goals = [
    { title: "Complete Leadership Training", progress: 75, target: "Dec 2025" },
    { title: "Launch Side Project", progress: 45, target: "May 2025" },
    { title: "Improve Public Speaking", progress: 60, target: "Sep 2025" },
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
            <Target className="w-6 h-6 text-[var(--pico-secondary)] mr-2" />
            <span
              className={`text-sm tracking-wider uppercase ${mutedTextColor}`}
            >
              Your Growth Hub
            </span>
          </div>
          <h2
            className={`mb-6 text-3xl font-bold sm:text-4xl lg:text-5xl ${textColor}`}
          >
            Track Progress &
            <span className="block bg-gradient-to-r from-[var(--pico-primary)] via-[var(--pico-secondary)] to-[var(--pico-accent)] bg-clip-text text-transparent">
              Connect with Mentors
            </span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${mutedTextColor}`}>
            Your personalized dashboard to manage mentorships, track goals, and
            accelerate your growth journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Goals Progress */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="h-full p-6 border-0 shadow-lg glass-light rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-xl font-semibold ${textColor}`}>
                  Your Goals
                </h3>
                <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--pico-secondary)]20 to-[var(--pico-accent)]20">
                  <TrendingUp className="w-5 h-5 text-[var(--pico-secondary)]" />
                </div>
              </div>

              <div className="space-y-6">
                {goals.map((goal, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${textColor}`}>
                        {goal.title}
                      </span>
                      <span className={`text-xs ${mutedTextColor}`}>
                        {goal.progress}%
                      </span>
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                    <div
                      className={`flex items-center text-xs ${mutedTextColor}`}
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      Target: {goal.target}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Mentor Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="h-full p-6 border-0 shadow-lg glass-light rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-xl font-semibold ${textColor}`}>
                  Recommended Mentors
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[var(--pico-secondary)] hover:text-[var(--pico-accent)] hover:bg-transparent"
                >
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {mentors.map((mentor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-2xl glass border border-foreground/10 hover:border-[var(--pico-secondary)]/30 transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <Avatar className="w-12 h-12">
                          <ImageWithFallback
                            src={mentor.image}
                            alt={mentor.name}
                            className="object-cover"
                          />
                          <AvatarFallback>
                            {mentor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute w-4 h-4 bg-green-400 border-2 border-white rounded-full -bottom-1 -right-1"></div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4
                              className={`font-semibold truncate ${textColor}`}
                            >
                              {mentor.name}
                            </h4>
                            <p className={`text-sm ${mutedTextColor}`}>
                              {mentor.role}
                            </p>
                            <p
                              className={`flex items-center mt-1 text-xs ${mutedTextColor}`}
                            >
                              <Briefcase className="w-3 h-3 mr-1" />
                              {mentor.company}
                              <MapPin className="w-3 h-3 ml-3 mr-1" />
                              {mentor.location}
                            </p>
                          </div>

                          <div className="flex items-center space-x-1 text-xs">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span className={mutedTextColor}>
                              {mentor.rating}
                            </span>
                            <span className={`${mutedTextColor}/70`}>
                              ({mentor.sessions})
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-3 mb-3">
                          {mentor.expertise
                            .slice(0, 3)
                            .map((skill, skillIndex) => (
                              <Badge
                                key={skillIndex}
                                variant="secondary"
                                className={`px-2 py-1 text-xs bg-card/50 ${mutedTextColor} hover:bg-card/70`}
                              >
                                {skill}
                              </Badge>
                            ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div
                            className={`flex items-center text-xs ${mutedTextColor}`}
                          >
                            <Clock className="w-3 h-3 mr-1" />
                            {mentor.nextAvailable}
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className={`${mutedTextColor} hover:text-[var(--pico-secondary)] hover:bg-transparent h-8 px-3`}
                            >
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-[var(--pico-secondary)] to-[var(--pico-accent)] text-white hover:bg-black hover:text-transparent hover:bg-gradient-to-r hover:from-[var(--pico-secondary)] hover:to-[var(--pico-accent)] hover:bg-clip-text h-8 px-4 transition-all duration-300"
                            >
                              Book Session
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
