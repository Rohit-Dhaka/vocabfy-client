import { useState } from "react";
import {Menu,X,BookOpen,Moon,Sun,ArrowUpRight} from "lucide-react";
import Button from "../common/Button";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../../context/AppProvider";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const {user,authLoading }  = useApp()
  if(authLoading){
    return null;
  }
 
  
  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About Us",
      path: "/about",
    },
    {
      name: "Courses",
      path: "/courses",
    },
    {
      name: "Blog",
      path: "/blog",
    },
  ];

  // =========================
  // DARK MODE
  // =========================
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // =========================
  // CLOSE MOBILE MENU
  // =========================
  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* =====================================================
          NAVBAR
      ====================================================== */}
      <header className="absolute left-0 top-0 z-50 w-full px-4 pt-5 sm:px-6">
        <nav
          className="
            mx-auto
            flex
            h-[52px]
            w-full
            max-w-[760px]
            items-center
            rounded-full
            border
            border-gray-200
            bg-white/90
            px-2
            shadow-sm
            backdrop-blur-xl
            transition-colors
            duration-300

            dark:border-gray-800
            dark:bg-black/90
          "
        >
          {/* =================================================
              LOGO
          ================================================== */}
          <Link
            path="/"
            className="
              group
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-black
              text-white
              transition-all
              duration-300
              hover:scale-105

              dark:bg-white
              dark:text-black
            "
          >
            <BookOpen
              size={17}
              strokeWidth={2.3}
              className="
                transition-transform
                duration-300
                group-hover:-rotate-6
              "
            />
          </Link>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}
          <div className="hidden flex-1 items-center justify-center gap-7 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.name}
                path={link.path}
                className="
                  group
                  relative                                    
                  font-semibold
                  text-gray-600
                  transition-colors
                  duration-200

                  hover:text-black

                  dark:text-gray-400
                  dark:hover:text-white
                "
              >
                {link.name}

                {/* Hover underline */}
                <span
                  className="
                    absolute
                    bottom-[0px]
                    left-1/2
                    h-[2px] rounded-full
                    w-0
                    -translate-x-1/2
                    bg-black
                    transition-all
                    duration-300
                    group-hover:w-full

                    dark:bg-white
                  "
                />
              </NavLink>
            ))}
          </div>

          {/* =================================================
              DESKTOP ACTIONS
              ONLY ONE COMMON BUTTON
          ================================================== */}
          <div className="hidden items-center gap-1 md:flex">

            {/* Dark / Light Mode */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className=" flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-all duration-200 hover:bg-gray-100 hover:text-black
                dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white"
            >
              {darkMode ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )}
            </button>

            {/* =================================================
                ONLY COMMON BUTTON — LOGIN
            ================================================== */}
         
            {user ? (<>  <Link to='/profile'> <img src={user.avatar} alt="" className="w-10 h-10 rounded-full" /></Link> </>)    :  (   <Button
              text="Log In"
              path="/login"
              variant="black"
              className="
                h-10
                pl-4
                pr-1                
              "
            />)  }
          </div>

          {/* =================================================
              MOBILE ACTIONS
          ================================================== */}
          <div className="ml-auto flex items-center gap-1 md:hidden">

            {/* Dark / Light Mode */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-black
                transition-all
                duration-200
                hover:bg-gray-100

                dark:text-white
                dark:hover:bg-gray-900
              "
            >
              {darkMode ? (
                <Sun size={16} />
              ) : (
                <Moon size={16} />
              )}
            </button>

            {/* Open Menu */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-black
                text-white
                transition-all
                duration-200
                hover:bg-gray-800

                dark:bg-white
                dark:text-black
                dark:hover:bg-gray-200
              "
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      {/* =====================================================
          MOBILE OVERLAY
      ====================================================== */}
      <div
        onClick={closeMenu}
        className={`
          fixed
          inset-0
          z-[60]
          bg-black/30
          backdrop-blur-sm
          transition-all
          duration-300
          md:hidden

          ${
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      />

      {/* =====================================================
          MOBILE DRAWER
      ====================================================== */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[70]
          flex
          h-dvh
          w-[88%]
          max-w-[380px]
          flex-col
          bg-white
          px-6
          py-6
          shadow-2xl
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]

          dark:bg-black

          md:hidden

          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* =================================================
            DRAWER HEADER
        ================================================== */}
        <div className="flex items-center justify-between">

          {/* Drawer Logo */}
          <Link
            path="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <span
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-black
                text-white

                dark:bg-white
                dark:text-black
              "
            >
              <BookOpen size={17} />
            </span>

            <span
              className="
                text-lg
                font-bold
                tracking-tight
                text-black

                dark:text-white
              "
            >
              Vocabfy
            </span>
          </Link>

          {/* Close Button */}
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-gray-100
              text-black
              transition-all
              duration-200
              hover:bg-gray-200

              dark:bg-gray-900
              dark:text-white
              dark:hover:bg-gray-800
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* =================================================
            MOBILE NAVIGATION
        ================================================== */}
        <div className="mt-12">

          {/* Heading */}
          <p
            className="
              mb-4
              px-1
              text-[10px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-gray-400
            "
          >
            Navigation
          </p>

          {/* Links */}
          <div className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.name}
                path={link.path}
                onClick={closeMenu}
                className="
                  group
                  flex
                  items-center
                  justify-between
                  border-b
                  border-gray-200
                  py-5
                  text-xl
                  font-semibold
                  tracking-tight
                  text-black
                  transition-colors
                  duration-200

                  hover:text-gray-500

                  dark:border-gray-800
                  dark:text-white
                  dark:hover:text-gray-400
                "
              >
                {/* Link Name */}
                <span>{link.name}</span>

                {/* Arrow */}
                <span
                  className="
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-gray-100
                    text-black
                    transition-all
                    duration-300

                    group-hover:rotate-45
                    group-hover:bg-black
                    group-hover:text-white

                    dark:bg-gray-900
                    dark:text-white
                    dark:group-hover:bg-white
                    dark:group-hover:text-black
                  "
                >
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* =================================================
            MOBILE BOTTOM
        ================================================== */}
        <div className="mt-auto">

          {/* ONLY COMMON BUTTON — LOGIN */}
          <Button
            text="Log In"
            path="/login"
            variant="black"
            className="w-full"
          />

          {/* Bottom Text */}
          <p
            className="
              mt-5
              text-center
              text-[10px]
              text-gray-400
            "
          >
            Learn words. Speak better.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;