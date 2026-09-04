import {
  Sparkles,
  Brain,
  Target,
} from "lucide-react";

const About = () => {

    const principles = [
  {
    icon: Sparkles,
    title: "Simple by design",
    description:
      "No unnecessary complexity. Just a simple and focused way to improve your vocabulary.",
  },
  {
    icon: Brain,
    title: "Learn that lasts",
    description:
      "Build vocabulary through consistent practice instead of trying to learn everything at once.",
  },
  {
    icon: Target,
    title: "Learn at your pace",
    description:
      "Set your own pace and practice whenever it fits naturally into your day.",
  },
];
  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative px-6 pb-24 pt-20 sm:pt-28">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/10" />
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Left */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-medium dark:border-gray-800 dark:bg-gray-900">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                About Vocabfy
              </span>

              <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Words become easier
                <span className="block text-blue-600 dark:text-blue-400">
                  when you use them.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 dark:text-gray-400">
                Vocabfy is built around a simple idea: learning vocabulary
                should not feel like memorizing a dictionary. Discover words,
                practice them, and turn them into words you actually remember.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/register"
                  className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
                >
                  Start Learning
                </a>

                <a
                  href="/pricing"
                  className="rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                >
                  Explore Plans
                </a>
              </div>
            </div>

            {/* Right - Word Visual */}
            <div className="relative mx-auto h-[360px] w-full max-w-md">

              {/* Main card */}
              <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-gray-200 bg-white p-7 shadow-xl shadow-gray-200/40 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    Today's word
                  </span>

                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-medium text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    New
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-bold">
                  Resilient
                </h3>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  able to recover quickly from difficulty
                </p>

                <div className="mt-6 rounded-xl bg-gray-50 p-4 text-xs leading-5 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  “She remained resilient even after several setbacks.”
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute left-0 top-10 rotate-[-8deg] rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                <p className="text-xs text-gray-400">Practice</p>
                <p className="mt-1 font-semibold">Consistency</p>
              </div>

              <div className="absolute bottom-8 right-0 rotate-[7deg] rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                <p className="text-xs text-gray-400">Remember</p>
                <p className="mt-1 font-semibold">Progress</p>
              </div>

              <div className="absolute right-3 top-0 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-black text-white shadow-lg dark:bg-white dark:text-black">
                <span className="text-lg">Aa</span>
              </div>

            </div>
          </div>
        </div>
      </section>


      {/* =====================================================
          PHILOSOPHY
      ===================================================== */}
 <section className="bg-white px-6 py-20 text-gray-900 dark:bg-gray-950 dark:text-white sm:py-24">
  <div className="mx-auto max-w-6xl">

    {/* ================= HEADER ================= */}
    <div className="max-w-2xl">

      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        How Vocabfy works
      </span>

      <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
        Learn a word.
        <span className="text-gray-400"> Make it yours.</span>
      </h2>

      <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
        Vocabfy keeps vocabulary learning simple. Discover new words,
        practice them, and gradually make them part of your everyday language.
      </p>

    </div>


    {/* ================= STEPS ================= */}
    <div className="mt-14 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">

      {/* ================= STEP 01 ================= */}
      <div className="group grid gap-8 py-10 md:grid-cols-[80px_1fr_260px] md:items-center">

        {/* Step */}
        <div className="flex items-center gap-3 md:block">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            01
          </span>

          <span className="text-xs text-gray-400 md:mt-3 md:block">
            Discover
          </span>
        </div>


        {/* Content */}
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Discover new words
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
            Find useful and interesting words that can actually improve
            the way you communicate.
          </p>
        </div>


        {/* Preview */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition duration-300 group-hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900">

          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-gray-400">
            New word
          </p>

          <p className="mt-3 text-xl font-semibold">
            articulate
          </p>

          <p className="mt-1 text-xs text-gray-400">
            able to express clearly
          </p>

        </div>

      </div>


      {/* ================= STEP 02 ================= */}
      <div className="group grid gap-8 py-10 md:grid-cols-[80px_1fr_260px] md:items-center">

        {/* Step */}
        <div className="flex items-center gap-3 md:block">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            02
          </span>

          <span className="text-xs text-gray-400 md:mt-3 md:block">
            Practice
          </span>
        </div>


        {/* Content */}
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Practice consistently
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
            Use repetition and active practice to move new words
            from short-term memory into long-term recall.
          </p>
        </div>


        {/* Preview */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition duration-300 group-hover:-translate-y-1 dark:border-gray-800 dark:bg-gray-900">

          <div className="flex items-center justify-between">

            <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-gray-400">
              Progress
            </p>

            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              72%
            </span>

          </div>

          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
            <div className="h-full w-[72%] rounded-full bg-blue-600 dark:bg-blue-400" />
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Keep going.
          </p>

        </div>

      </div>


      {/* ================= STEP 03 ================= */}
      <div className="group grid gap-8 py-10 md:grid-cols-[80px_1fr_260px] md:items-center">

        {/* Step */}
        <div className="flex items-center gap-3 md:block">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-xs font-bold text-white dark:bg-white dark:text-black">
            03
          </span>

          <span className="text-xs text-gray-400 md:mt-3 md:block">
            Remember
          </span>
        </div>


        {/* Content */}
        <div>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Make words yours
          </h3>

          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
            The goal isn't just remembering definitions. It's being able
            to recognize and confidently use words when you need them.
          </p>
        </div>


        {/* Preview */}
        <div className="rounded-2xl bg-black p-5 text-white transition duration-300 group-hover:-translate-y-1 dark:bg-white dark:text-black">

          <p className="text-[10px] font-medium uppercase tracking-[0.15em] opacity-40">
            Your vocabulary
          </p>

          <div className="mt-4 flex flex-wrap gap-2">

            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs dark:bg-black/10">
              articulate
            </span>

            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs dark:bg-black/10">
              resilient
            </span>

            <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs dark:bg-black/10">
              curious
            </span>

          </div>

        </div>

      </div>

    </div>


    {/* ================= BOTTOM ================= */}
    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      <p className="max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">
        You don't need to learn everything at once.
        <span className="font-medium text-gray-900 dark:text-white">
          {" "}One word at a time is enough.
        </span>
      </p>

      <div className="flex items-center gap-2 text-sm font-semibold">
        Simple learning
        <span className="text-blue-600 dark:text-blue-400">
          →
        </span>
      </div>

    </div>

  </div>
</section>

      {/* =====================================================
          NUMBERS / IDENTITY
      ===================================================== */}
      <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">

        {/* Section Header */}
        <div className="mb-10 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Our principles
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Learning should feel
            <span className="text-gray-400"> simple.</span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">
            Everything we build at Vocabfy is focused on making vocabulary
            learning simple, consistent, and useful.
          </p>
        </div>


        {/* Principles */}
        <div className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 md:grid-cols-3">

          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group p-7 transition hover:bg-gray-50 dark:hover:bg-gray-800/50 sm:p-8 ${
                  index !== principles.length - 1
                    ? "border-b border-gray-200 dark:border-gray-800 md:border-b-0 md:border-r"
                    : ""
                }`}
              >

                {/* Icon */}
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white">
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                  />
                </div>


                {/* Content */}
                <h3 className="mt-7 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>


                {/* Small Number */}
                <div className="mt-8 text-xs font-medium text-gray-300 dark:text-gray-700">
                  0{index + 1}
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>


  

  

    </main>
  );
};

export default About;