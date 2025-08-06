import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Load and apply saved theme preferences on app startup
    // Only run on client side where localStorage is available
    if (typeof window !== 'undefined') {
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
      root.className = `theme-${themeId}`;
      
      // Apply saved dark mode, or default dark mode, or fallback to true (dark mode)
      let isDarkMode = true; // Fallback
      if (savedDarkMode !== null) {
        isDarkMode = savedDarkMode === "true";
      } else if (defaultDarkMode !== null) {
        isDarkMode = defaultDarkMode === "true";
      }
      
      if (isDarkMode) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, []);

  return <Component {...pageProps} />
} 