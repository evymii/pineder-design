import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Sprout, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import Link from "next/link";

export function Navigation() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  // Text color based on theme mode - FIXED LOGIC
  const textColor = isDarkMode ? "text-white" : "text-black";

  // Navigation items with their routes
  const navigationItems = [
    { name: "Features", href: "/#features" },
    { name: "Mentors", href: "/mentors" },
    { name: "Community", href: "/#community" },
    { name: "Pricing", href: "/#pricing" },
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md border-border/50"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--pico-secondary)] to-[var(--pico-accent)] flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-semibold ${textColor}`}>
                Pineder
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden space-x-8 md:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${textColor} hover:text-[var(--pico-secondary)] transition-colors duration-200 font-medium cursor-pointer`}
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {item.name}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="items-center hidden space-x-4 md:flex">
            <ThemeSwitcher />
            <Button
              variant="ghost"
              className={`${textColor} hover:text-[var(--pico-secondary)] hover:bg-foreground/5 glow-hover rounded-2xl font-medium`}
            >
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-[var(--pico-secondary)] to-[var(--pico-accent)] text-white hover:bg-black hover:text-transparent hover:bg-gradient-to-r hover:from-[var(--pico-secondary)] hover:to-[var(--pico-accent)] hover:bg-clip-text glow-hover rounded-2xl border-0 transition-all duration-300 font-medium">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${textColor} hover:bg-foreground/5`}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="py-4 border-t md:hidden border-border/50 bg-background/95 backdrop-blur-md"
          >
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${textColor} hover:text-[var(--pico-secondary)] transition-colors duration-200 py-2 font-medium cursor-pointer block`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col pt-4 space-y-2">
                <Button
                  variant="ghost"
                  className={`${textColor} hover:text-[var(--pico-secondary)] hover:bg-foreground/5 justify-start rounded-2xl font-medium`}
                >
                  Sign In
                </Button>
                <Button className="bg-gradient-to-r from-[var(--pico-secondary)] to-[var(--pico-accent)] text-white hover:bg-black hover:text-transparent hover:bg-gradient-to-r hover:from-[var(--pico-secondary)] hover:to-[var(--pico-accent)] hover:bg-clip-text justify-start rounded-2xl border-0 transition-all duration-300 font-medium">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
