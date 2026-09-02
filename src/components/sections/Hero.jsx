
import Button from "../common/Button";

const Hero = () => {
const users = [
  {
    id: 1,
    name: "Alex",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Sarah",
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 3,
    name: "John",
    image: "https://i.pravatar.cc/150?img=33",
  },
  {
    id: 4,
    name: "Mia",
    image: "https://i.pravatar.cc/150?img=45",
  },
];


  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gray-50
        px-4
        pb-20
        pt-32
        text-black
        transition-colors
        duration-300
        dark:bg-black
        dark:text-white
        sm:px-6
        lg:px-8
      "
    >
      {/* =========================
          BACKGROUND
      ========================= */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            dark:opacity-[0.06]
          "
          style={{
            backgroundImage: `
              linear-gradient(currentColor 1px, transparent 1px),
              linear-gradient(90deg, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* =========================
          DECORATIVE BOXES
      ========================= */}
      <div
        className="
          absolute
          left-[7%]
          top-[28%]
          hidden
          h-14
          w-14
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-sm
          dark:border-gray-800
          dark:bg-gray-900
          lg:block
        "
      />

      <div
        className="
          absolute
          right-[8%]
          top-[22%]
          hidden
          h-20
          w-20
          rounded-2xl
          border
          border-gray-200
          bg-white
          shadow-sm
          dark:border-gray-800
          dark:bg-gray-900
          lg:block
        "
      />

      {/* =========================
          MAIN CONTAINER
      ========================= */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* =========================
            SOCIAL PROOF
        ========================= */}
        <div className="mb-7 flex justify-center">
          <div
            className="
              flex
              items-center
              gap-3
              rounded-full
              border
              border-gray-200
              bg-white
              px-3
              py-2
              shadow-sm
              dark:border-gray-800
              dark:bg-gray-900
            "
          >
          <div className="flex -space-x-2">
  {users.map((user) => (
    <div
      key={user.id}
      title={user.name}
      className="
        h-7
        w-7
        overflow-hidden
        rounded-full
        border-2
        border-white
        bg-gray-200
        dark:border-black
        dark:bg-gray-800
      "
    >
      <img
        src={user.image}
        alt={user.name}
        className="h-full w-full object-cover"
      />
    </div>
  ))}
</div>

            <div className="h-4 w-px bg-gray-200 dark:bg-gray-800" />

            <p className="text-xs font-medium text-gray-500 sm:text-sm">
              Join{" "}
              <span className="font-bold text-black dark:text-white">
                10,000+
              </span>{" "}
              learners
            </p>
          </div>
        </div>

        {/* =========================
            HERO CONTENT
        ========================= */}
        <div className="mx-auto max-w-4xl text-center">

          {/* Heading */}
          <h1
            className="
              font-heading
              text-[48px]
              font-black
              leading-[0.92]
              tracking-[-0.055em]
              text-black
              dark:text-white
              sm:text-[64px]
              md:text-[76px]
              lg:text-[88px]
            "
          >
            Build your
            <br />

            <span className="text-gray-400 dark:text-gray-500">
              vocabulary.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mx-auto
              mt-7
              max-w-xl
              text-sm
              leading-6
              text-gray-500
              dark:text-gray-400
              sm:text-base
              sm:leading-7
            "
          >
            Learn new words every day, practice with smart
            exercises, and track your progress as you build
            stronger language skills.
          </p>

          {/* =========================
              BUTTONS
          ========================= */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
  text="Start Learning"
  path="#start"
  variant="black"
/>
<Button
  text="Get Started"
  path="/signup"
  variant="white"
/>
          
          </div>
        </div>

      

      </div>
    </section>
  );
};

export default Hero;