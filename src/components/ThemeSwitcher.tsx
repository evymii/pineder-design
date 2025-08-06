"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Palette, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const themes = [
  {
    id: 1,
    name: "Original",
    colors: ["#9dc3c2", "#77a6b6", "#4d7298"],
    description: "Teal & Blue",
  },
  {
    id: 2,
    name: "Nature",
    colors: ["#db6c79", "#e05263", "#ce4760"],
    description: "Pink & Red",
  },
  {
    id: 3,
    name: "Fresh",
    colors: ["#72bda3", "#5e8c61", "#4e6151"],
    description: "Mint Greens",
  },
  {
    id: 4,
    name: "Forest",
    colors: ["#119822", "#2bc016", "#27a700"],
    description: "Deep Greens",
  },
  {
    id: 5,
    name: "Ocean",
    colors: ["#bfd7ea", "#91aec1", "#508ca4"],
    description: "Ocean Blues",
  },
  {
    id: 6,
    name: "Vibrant",
    colors: ["#ff87ab", "#f191ac", "#fcc8c2"],
    description: "Colorful Mix",
  },
];

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState(4); // Forest theme as default
  const [isDarkMode, setIsDarkMode] = useState(true); // Dark mode as default
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Apply theme and mode to document
    const root = document.documentElement;
    root.className = `theme-${currentTheme}`;

    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("pico-theme", currentTheme.toString());
      localStorage.setItem("pico-dark-mode", isDarkMode.toString());
    }
  }, [currentTheme, isDarkMode]);

  useEffect(() => {
    // Load theme and mode from localStorage on mount
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("pico-theme");
      const savedDarkMode = localStorage.getItem("pico-dark-mode");
      const defaultTheme = localStorage.getItem("pico-default-theme");
      const defaultDarkMode = localStorage.getItem("pico-default-dark-mode");

      // Load theme: saved theme, or default theme, or fallback to 4
      if (savedTheme) {
        setCurrentTheme(parseInt(savedTheme));
      } else if (defaultTheme) {
        setCurrentTheme(parseInt(defaultTheme));
      }

      // Load dark mode: saved dark mode, or default dark mode, or fallback to true
      if (savedDarkMode !== null) {
        setIsDarkMode(savedDarkMode === "true");
      } else if (defaultDarkMode !== null) {
        setIsDarkMode(defaultDarkMode === "true");
      }
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const currentThemeData = themes.find((theme) => theme.id === currentTheme);

  // Text color based on theme mode
  const textColor = isDarkMode ? "text-white" : "text-black";

  return (
    <div className="relative flex items-center space-x-2">
      {/* Dark/Light Mode Toggle */}
      <Button
        onClick={toggleDarkMode}
        variant="ghost"
        size="sm"
        className={`p-2 rounded-full bg-background/20 backdrop-blur-sm border border-border hover:bg-background/30 transition-all duration-300 ${textColor}`}
      >
        {isDarkMode ? (
          <Sun className="w-4 h-4" />
        ) : (
          <Moon className="w-4 h-4" />
        )}
      </Button>

      {/* Theme Switcher */}
      <div className="relative">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="ghost"
          size="sm"
          className={`relative p-2 rounded-full bg-background/20 backdrop-blur-sm border border-border hover:bg-background/30 transition-all duration-300 ${textColor}`}
        >
          <Palette className="w-4 h-4" />

          {/* Theme indicator dots */}
          <div className="absolute flex space-x-1 -top-1 -right-1">
            {currentThemeData?.colors.slice(0, 3).map((color, index) => (
              <div
                key={index}
                className="w-2 h-2 border rounded-full border-background"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </Button>

        {/* Theme dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute left-0 z-50 w-64 p-4 mt-2 border shadow-xl top-full bg-card/95 backdrop-blur-md border-border rounded-xl"
            >
              <div className="space-y-3">
                <h3 className={`text-sm font-semibold mb-3 ${textColor}`}>
                  Choose Theme
                </h3>

                {themes.map((theme) => (
                  <motion.button
                    key={theme.id}
                    onClick={() => {
                      setCurrentTheme(theme.id);
                      setIsOpen(false);
                    }}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 text-left ${
                      currentTheme === theme.id
                        ? "border-primary/30 bg-primary/10"
                        : "border-border hover:border-primary/20 hover:bg-primary/5"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${textColor}`}>
                        {theme.name}
                      </span>
                      {currentTheme === theme.id && (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>

                    <p
                      className={`text-xs mb-3 ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      {theme.description}
                    </p>

                    {/* Color palette preview */}
                    <div className="flex space-x-2">
                      {theme.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 border rounded-md border-border"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </motion.button>
                ))}

                {/* Set as Default Button */}
                <div className="pt-3 border-t border-border">
                  <motion.button
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        localStorage.setItem(
                          "pico-default-theme",
                          currentTheme.toString()
                        );
                        localStorage.setItem(
                          "pico-default-dark-mode",
                          isDarkMode.toString()
                        );
                        // Show a brief success message
                        const button =
                          document.activeElement as HTMLButtonElement;
                        if (button) {
                          const originalText = button.textContent;
                          button.textContent = "Default Set!";
                          button.disabled = true;
                          setTimeout(() => {
                            button.textContent = originalText;
                            button.disabled = false;
                          }, 1500);
                        }
                      }
                    }}
                    className="w-full p-2 text-sm font-medium text-center transition-all duration-300 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 hover:border-primary/30"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Set Current Theme as Default
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Backdrop to close dropdown */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
