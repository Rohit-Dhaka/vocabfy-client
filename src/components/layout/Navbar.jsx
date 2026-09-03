import { useState } from "react";
import {
  Menu,
  X,
  BookOpen,
  Moon,
  Sun,
  ArrowUpRight,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Button from "../common/Button";
import { useApp } from "../../context/AppProvider";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const { user, authLoading } = useApp();

  if (authLoading) {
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

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      <header className="absolute left-0 top-0 z-50 w-full px-4 pt-5 sm:px-6">
        <nav className="mx-auto flex h-[52px] w-full max-w-[760px] items-center rounded-full border border-gray-200 bg-white/90 px-2 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-gray-800 dark:bg-black/90">
          <Link
            to="/"
            className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:scale-105 dark:bg-white dark:text-black"
          >
            <BookOpen
              size={17}
              strokeWidth={2.3}
              className="transition-transform duration-300 group-hover:-rotate-6"
            />
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-7 md:flex">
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
                      className={`absolute bottom-[-4px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-black transition-all duration-300 dark:bg-white ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition-all duration-200 hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-white"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {user ? (
              <Link to="/profile" className="ml-1">
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="h-10 w-10 rounded-full object-cover border border-gray-200 dark:border-gray-700"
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

          <div className="ml-auto flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full text-black transition-all duration-200 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-900"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-all duration-200 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[88%] max-w-[380px] flex-col bg-white px-6 py-6 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-black md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
              <BookOpen size={17} />
            </span>

            <span className="text-lg font-bold tracking-tight text-black dark:text-white">
              Vocabfy
            </span>
          </Link>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-black transition-all duration-200 hover:bg-gray-200 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-12">
          <p className="mb-4 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
            Navigation
          </p>

          <div className="flex flex-col">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `group flex items-center justify-between border-b border-gray-200 py-5 text-xl font-semibold tracking-tight transition-colors duration-200 dark:border-gray-800 ${
                    isActive
                      ? "text-gray-500 dark:text-gray-400"
                      : "text-black hover:text-gray-500 dark:text-white dark:hover:text-gray-400"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>

                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-black text-white dark:bg-white dark:text-black"
                          : "bg-gray-100 text-black group-hover:rotate-45 group-hover:bg-black group-hover:text-white dark:bg-gray-900 dark:text-white dark:group-hover:bg-white dark:group-hover:text-black"
                      }`}
                    >
                      <ArrowUpRight size={15} />
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          {user ? (
            <Link
              to="/profile"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 dark:border-gray-800"
            >
              <img
                src={user.avatar}
                alt="Profile"
                className="h-10 w-10 rounded-full object-cover"
              />

              <div className="min-w-0">
                <p className="truncate font-semibold text-black dark:text-white">
                  {user.name}
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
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

          <p className="mt-5 text-center text-[10px] text-gray-400">
            Learn words. Speak better.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;