const FinalCTA = () => {
  return (
    <section className="bg-white px-6 pb-20 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">

        {/* CTA Box */}
        <div className="rounded-3xl bg-[#0a0a0a] px-7 py-14 text-center sm:px-12 sm:py-16">

          {/* Label */}
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">
            Start Learning
          </span>

          {/* Heading */}
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Build a better vocabulary,
            <span className="block text-white/40">
              one word at a time.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/40">
            Discover new words, practice regularly, and improve your
            vocabulary every day.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              Start Learning
              <span>→</span>
            </a>

            <a
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Pricing
            </a>

          </div>

        </div>

    

      </div>
    </section>
  );
};

export default FinalCTA;