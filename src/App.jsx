import { useEffect, useState } from "react";
import { Route, Routes, Outlet } from "react-router-dom";
import { Toaster } from "sonner";

import Navbar from "./components/layout/Navbar";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import ForgotPassword from "./components/auth/ForgotPassword";
import VerifyEmail from "./components/auth/VerifyEmail";
import VerifyOtp from "./components/auth/VerifyOtp";
import ResetPassword from "./components/auth/ResetPassword";

import Home from "./pages/Home";
import Profile from "./components/profile/Profile";

import "./App.css";

const MainLayout = ({ darkMode, setDarkMode }) => {
  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Outlet />
    </>
  );
};

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("vocabfy-theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("vocabfy-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 text-black transition-colors duration-300 dark:bg-black dark:text-white">
      <Toaster position="bottom-center" richColors closeButton duration={9000} />

      <Routes>
        <Route element={<MainLayout darkMode={darkMode} setDarkMode={setDarkMode} />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </div>
  );
};

export default App;