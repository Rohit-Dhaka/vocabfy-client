import { useEffect, useState } from "react";
import { BookOpen, Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../common/Button";
import { useApp } from "../../context/AppProvider";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const { user, authLoading } = useApp();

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
      name: "Pricing",
      path: "/pricing",
    },
    {
      name: "FAQ",
      path: "/faq",
    },
  ];

  /* =========================
      BODY SCROLL LOCK
  ========================= */
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  if (authLoading) {
    return null;
  }

  return (
    <>
      {/* ==================================================
          HEADER
          NOT FIXED
      ================================================== */}
      <header className="relative w-full px-4 pt-5 sm:px-6">
        <nav
          className="
            relative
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
            dark:border-gray-800
            dark:bg-black/90
          "
        >
          {/* =========================
              LOGO
          ========================= */}
          <Link
            to="/"
            onClick={closeMenu}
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
              transition-transform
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

          {/* =========================
              DESKTOP NAVIGATION
          ========================= */}
          <div
            className="
              hidden
              flex-1
              items-center
              justify-center
              gap-7
              md:flex
            "
          >
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `group relative font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-black dark:text-white"
                      : "text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    <span
                      className={`
                        absolute
                        bottom-[-4px]
                        left-1/2
                        h-[2px]
                        -translate-x-1/2
                        rounded-full
                        bg-black
                        transition-all
                        duration-300
                        dark:bg-white
                        ${
                          isActive
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }
                      `}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* =========================
              DESKTOP RIGHT
          ========================= */}
          <div className="hidden items-center gap-1 md:flex">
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
                text-gray-600
                transition
                hover:bg-gray-100
                hover:text-black
                dark:text-gray-400
                dark:hover:bg-gray-900
                dark:hover:text-white
              "
            >
              {darkMode ? (
                <Sun size={15} />
              ) : (
                <Moon size={15} />
              )}
            </button>

            {user ? (
              <Link
                to="/profile"
                className="ml-1"
              >
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="
                    h-10
                    w-10
                    rounded-full
                    border
                    border-gray-200
                    object-cover
                    dark:border-gray-700
                  "
                />
              </Link>
            ) : (
              <Button
                text="Log In"
                path="/login"
                variant="black"
                className="h-10 pl-4 pr-1"
              />
            )}
          </div>

          {/* =========================
              MOBILE DARK MODE
          ========================= */}
          <div className="ml-auto md:hidden">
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
                transition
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
          </div>
        </nav>

        {/* ==================================================
            SINGLE MOBILE MENU BUTTON

            CLOSED → HAMBURGER
            OPEN   → X
        ================================================== */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`
             absolute
             z-[130]
            right-6
            top-6
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-black
            text-white
            transition-all
            duration-300
            hover:bg-gray-800
            dark:bg-white
            dark:text-black
            dark:hover:bg-gray-200
            md:hidden
          `}
        >
          {/* TOP */}
          <span
            className={`
              absolute
              h-[2px]
              w-[22px]
              rounded-full
              bg-white
              transition-all
              duration-300
              dark:bg-black

              ${
                open
                  ? "rotate-45"
                  : "-translate-y-[6px]"
              }
            `}
          />

          {/* CENTER */}
          <span
            className={`
              absolute
              h-[2px]
              w-[22px]
              rounded-full
              bg-white
              transition-all
              duration-300
              dark:bg-black

              ${
                open
                  ? "opacity-0"
                  : "opacity-100"
              }
            `}
          />

          {/* BOTTOM */}
          <span
            className={`
              absolute
              h-[2px]
              w-[22px]
              rounded-full
              bg-white
              transition-all
              duration-300
              dark:bg-black

              ${
                open
                  ? "-rotate-45"
                  : "translate-y-[6px]"
              }
            `}
          />
        </button>
      </header>

      {/* ==================================================
          MOBILE BACKDROP
      ================================================== */}
      <div
        onClick={closeMenu}
        className={`
          fixed
          inset-0
          z-[70]
          bg-black/30
          backdrop-blur-sm
          transition-opacity
          duration-300
          md:hidden

          ${
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }
        `}
      />

      {/* ==================================================
          MOBILE DRAWER
      ================================================== */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[100]
          flex
          h-dvh
          w-full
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
        {/* =========================
            MOBILE LOGO
        ========================= */}
        <div className="flex h-10 items-center">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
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
                font-semibold
                text-black
                dark:text-white
              "
            >
              Vocabfy
            </span>
          </Link>
        </div>

        {/* =========================
            NAVIGATION
        ========================= */}
        <div className="mt-12">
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

          <div className="flex flex-col">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `
                    flex
                    items-center
                    justify-between
                    border-b
                    border-gray-200
                    py-5
                    text-xl
                    font-semibold
                    tracking-tight
                    transition-colors
                    duration-200
                    dark:border-gray-800

                    ${
                      isActive
                        ? "text-gray-500 dark:text-gray-400"
                        : "text-black hover:text-gray-500 dark:text-white dark:hover:text-gray-400"
                    }
                  `
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* =========================
            BOTTOM
        ========================= */}
        <div className="mt-auto">
          {user ? (
            <Link
              to="/profile"
              onClick={closeMenu}
              className="
                flex
                items-center
                gap-3
                rounded-xl
                border
                border-gray-200
                p-3
                dark:border-gray-800
              "
            >
              <img
                src={user.avatar}
                alt="Profile"
                className="
                  h-10
                  w-10
                  rounded-full
                  object-cover
                "
              />

              <div className="min-w-0">
                <p
                  className="
                    truncate
                    font-semibold
                    text-black
                    dark:text-white
                  "
                >
                  {user.name}
                </p>

                <p
                  className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  View Profile
                </p>
              </div>
            </Link>
          ) : (
            <Button
              text="Log In"
              path="/login"
              variant="black"
              className="w-full"
            />
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;