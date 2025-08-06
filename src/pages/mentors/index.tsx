import Head from "next/head";
import { Navigation } from "../../components/Navigation";
import { useState, useEffect } from "react";

const MentorsPage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(4); // Default to Forest theme

  useEffect(() => {
    // Load and apply saved theme preferences on mount
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("pico-theme");
      const savedDarkMode = localStorage.getItem("pico-dark-mode");
      const defaultTheme = localStorage.getItem("pico-default-theme");
      const defaultDarkMode = localStorage.getItem("pico-default-dark-mode");

      const root = document.documentElement;

      // Apply saved theme, or default theme, or fallback to theme 4 (Forest)
      let themeId = 4; // Fallback
      if (savedTheme) {
        themeId = parseInt(savedTheme);
      } else if (defaultTheme) {
        themeId = parseInt(defaultTheme);
      }
      setCurrentTheme(themeId);
      root.className = `theme-${themeId}`;

      // Apply saved dark mode, or default dark mode, or fallback to true (dark mode)
      let isDark = true; // Fallback
      if (savedDarkMode !== null) {
        isDark = savedDarkMode === "true";
      } else if (defaultDarkMode !== null) {
        isDark = defaultDarkMode === "true";
      }
      setIsDarkMode(isDark);
      if (isDark) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, []);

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

  // Check if current theme is the default
  const isDefaultTheme =
    typeof window !== "undefined" &&
    localStorage.getItem("pico-default-theme") &&
    parseInt(localStorage.getItem("pico-default-theme") || "0") ===
      currentTheme;

  return (
    <>
      <Head>
        <title>Mentors - Pineder</title>
        <meta
          name="description"
          content="Find your perfect mentor on Pineder - Connect with experienced professionals to accelerate your growth."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div
        className={`min-h-screen ${isDarkMode ? "bg-black" : "bg-background"}`}
      >
        <Navigation />
        <main className="pt-16">
          <div className="px-4 py-24 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <h1 className={`mb-8 text-4xl font-bold ${textColor}`}>
              Find Your Perfect Mentor
            </h1>
            <p className={`mb-8 text-lg ${mutedTextColor}`}>
              Connect with experienced professionals who can guide you on your
              journey to success.
            </p>
            <div
              className={`p-8 border rounded-3xl ${
                isDarkMode
                  ? "bg-gray-900 border-gray-700"
                  : "bg-card border-border"
              }`}
            >
              <h2 className={`mb-4 text-2xl font-semibold ${textColor}`}>
                Available Mentors
              </h2>
              <p className={mutedTextColor}>
                Our mentor matching system is coming soon! Stay tuned for an
                amazing experience.
              </p>

              {/* Theme Status Indicator */}
              <div
                className={`mt-6 p-4 rounded-lg ${
                  isDarkMode
                    ? "bg-gray-800 border border-gray-600"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                <h3 className={`text-sm font-medium mb-2 ${textColor}`}>
                  Current Theme Status
                </h3>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isDarkMode ? "bg-green-400" : "bg-blue-500"
                    }`}
                  ></div>
                  <span className={`text-sm ${mutedTextColor}`}>
                    {isDarkMode ? "Dark Mode Active" : "Light Mode Active"}
                  </span>
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`text-sm ${mutedTextColor}`}>
                    Theme: {currentTheme} (Forest)
                    {isDefaultTheme ? " - Default" : ""}
                  </span>
                </div>
                <p className={`text-xs mt-2 ${mutedTextColor}`}>
                  Use the theme switcher in the navigation to change themes and
                  colors.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default MentorsPage;
