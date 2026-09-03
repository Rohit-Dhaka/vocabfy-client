import { useEffect, useState } from "react";
import { Route, Routes, Outlet } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import ForgotPassword from "./components/auth/ForgotPassword";
import VerifyEmail from "./components/auth/VerifyEmail";
import VerifyOtp from "./components/auth/VerifyOtp";
import ResetPassword from "./components/auth/ResetPassword";

import Home from "./pages/Home";
import Profile from "./components/profile/Profile";

import { Toaster } from "sonner";

import "./App.css";


// ===============================
// LAYOUT WITH NAVBAR
// ===============================

function MainLayout({ darkMode, setDarkMode }) {
  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Outlet />
    </>
  );
}


// ===============================
// APP
// ===============================

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("vocabfy-theme") === "dark";
  });


  // ===============================
  // DARK MODE
  // ===============================

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");

      localStorage.setItem(
        "vocabfy-theme",
        "dark"
      );
    } else {
      document.documentElement.classList.remove("dark");

      localStorage.setItem(
        "vocabfy-theme",
        "light"
      );
    }
  }, [darkMode]);


  return (
    <div
      className="
        min-h-screen
        bg-gray-50
        text-black
        transition-colors
        duration-300
        dark:bg-black
        dark:text-white
      "
    >

      {/* ===============================
          TOASTER
      =============================== */}

      <Toaster
        position="bottom-center"
        richColors
        closeButton
        duration={9000}
      />


      <Routes>

        {/* ==========================================
            ROUTES WITH NAVBAR
        ========================================== */}

        <Route
          element={
            <MainLayout
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        >

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />


          {/* PROFILE */}

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>


        {/* ==========================================
            AUTH ROUTES
            NO NAVBAR
        ========================================== */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/verify-email"
          element={<VerifyEmail />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/verify-otp"
          element={<VerifyOtp />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

      </Routes>

    </div>
  );
}

export default App;

// import { useEffect, useState } from "react";
// import { Route, Routes } from "react-router-dom";

// import Navbar from "./components/layout/Navbar";
// import Login from "./components/auth/Login";
// import Home from "./pages/Home";

// import "./App.css";
// import Register from "./components/auth/Register";
// import ForgotPassword from "./components/auth/ForgotPassword";
// import {Toaster} from 'sonner'
// import VerifyEmail from "./components/auth/VerifyEmail";
// import VerifyOtp from "./components/auth/VerifyOtp";
// import ResetPassword from "./components/auth/ResetPassword";

// function App() {
//   const [darkMode, setDarkMode] = useState(() => {
//     return localStorage.getItem("vocabfy-theme") === "dark";
//   });

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("vocabfy-theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("vocabfy-theme", "light");
//     }
//   }, [darkMode]);

//   return (
//     <div
//       className="
//         min-h-screen
//         bg-gray-50
//         text-black
//         transition-colors
//         duration-300
//         dark:bg-black
//         dark:text-white
//       "
//     >
//       <Toaster
//           position="bottom-center"
//         richColors
//         closeButton
//         duration={9000}
//       />
//       <Routes>

//         {/* ================= HOME ================= */}
//         <Route path="/" element={
//             <>
//               <Navbar darkMode={darkMode}setDarkMode={setDarkMode}/>
//               <Home />
//             </>
//           }
//         />

//         {/* ================= LOGIN ================= */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/verify-email" element={<VerifyEmail />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/verify-otp" element={<VerifyOtp />} />
//         <Route path="/reset-password" element={<ResetPassword />} />

//       </Routes>
//     </div>
//   );
// }

// export default App;