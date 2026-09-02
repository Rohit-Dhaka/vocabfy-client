import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("vocabfy-theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("vocabfy-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("vocabfy-theme", "light");
    }
  }, [darkMode]);

  return (
    <div
      className="
        min-h-screen
        bg-light
        text-dark
        transition-colors
        duration-300

        dark:bg-dark
        dark:text-light
      "
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero />
    </div>
  );
}

export default App;