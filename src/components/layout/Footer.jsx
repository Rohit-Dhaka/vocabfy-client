const Footer = () => {
  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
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

  return (
    <footer className="border-t border-white/10 bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* ================= MAIN ================= */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1fr_0.7fr_1.3fr]">

          {/* ================= BRAND ================= */}
          <div>
            <a
              href="/"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-black">
                V
              </span>

              <span className="text-xl font-bold tracking-tight">
                Vocabfy
              </span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/40">
              A simple way to build a stronger vocabulary,
              one word at a time.
            </p>
         
          </div>


          {/* ================= NAVIGATION ================= */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/30">
              Explore
            </p>

            <nav className="mt-5">
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      className="text-sm text-white/50 transition hover:text-white"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>


          {/* ================= NEWSLETTER ================= */}
          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/30">
              Stay updated
            </p>

            <h3 className="mt-4 text-xl font-semibold">
              Keep learning.
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-white/40">
              Get useful vocabulary tips and learning updates
              directly in your inbox.
            </p>

            <form className="mt-6 flex max-w-md overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-1 focus-within:border-white/25">

              <input
                type="email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-white/25"
              />

              <button
                type="submit"
                className="rounded-lg bg-white px-5 py-3 text-xs font-semibold text-black transition hover:bg-white/90"
              >
                Subscribe
              </button>

            </form>

            <p className="mt-3 text-[10px] text-white/20">
              No spam. Unsubscribe anytime.
            </p>

          </div>

        </div>


        {/* ================= BOTTOM ================= */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Vocabfy. All rights reserved.
          </p>

          <p className="text-xs text-white/25">
            Learn. Practice. Remember.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;