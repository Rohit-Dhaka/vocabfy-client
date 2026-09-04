import { useState } from "react";

const plans = [
  {
    name: "Free",
    description: "Start building your vocabulary.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    type: "free",
    features: [
      "Daily vocabulary practice",
      "Basic word lists",
      "Vocabulary quizzes",
      "Learning progress",
    ],
    button: "Start Free",
  },
  {
    name: "Pro",
    description: "For serious vocabulary learners.",
    monthlyPrice: 29,
    yearlyPrice: 249,
    popular: true,
    type: "subscription",
    features: [
      "Unlimited vocabulary practice",
      "Advanced word lists",
      "Unlimited quizzes",
      "Detailed progress tracking",
      "Personalized learning",
    ],
    button: "Get Pro",
  },
  {
    name: "Lifetime",
    description: "Learn once. Keep it forever.",
    monthlyPrice: 999,
    yearlyPrice: 999,
    popular: false,
    type: "lifetime",
    features: [
      "Everything in Pro",
      "Lifetime access",
      "Future feature updates",
      "Advanced analytics",
      "Priority support",
    ],
    button: "Get Lifetime",
  },
];

const Pricing = () => {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="min-h-screen bg-[#f5f5f5] px-5 py-16 text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* ================= HEADER ================= */}
      <div className="mx-auto max-w-3xl text-center">

        <span className="inline-flex rounded-full bg-white px-3 py-1 text-[10px] font-medium shadow-sm dark:bg-gray-900">
          Pricing
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Simple pricing. Better learning.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">
          Start for free or choose a plan that fits your learning journey.
        </p>


        {/* ================= BILLING TOGGLE ================= */}
        <div className="mt-6 inline-flex items-center rounded-full bg-white p-1 shadow-sm dark:bg-gray-900">

          <button
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-5 py-2 text-xs font-medium transition ${
              billing === "monthly"
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "text-gray-500 hover:text-black dark:hover:text-white"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setBilling("yearly")}
            className={`rounded-full px-5 py-2 text-xs font-medium transition ${
              billing === "yearly"
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "text-gray-500 hover:text-black dark:hover:text-white"
            }`}
          >
            Yearly
          </button>

        </div>

      </div>


      {/* ================= PRICING CARDS ================= */}
      <div className="mx-auto mt-12 grid max-w-6xl items-center gap-6 md:grid-cols-3">

        {plans.map((plan) => {

          const price =
            plan.type === "lifetime"
              ? plan.monthlyPrice
              : billing === "monthly"
                ? plan.monthlyPrice
                : plan.yearlyPrice;

          return (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-7 transition-all duration-300 ${
                plan.popular
                  ? "scale-105 border-black bg-black text-white shadow-2xl dark:border-white dark:bg-white dark:text-black"
                  : "border-gray-200 bg-white text-gray-900 shadow-sm hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:text-white"
              }`}
            >

              {/* ================= BADGE ================= */}
              {plan.popular && (
                <span
                  className={`absolute right-5 top-5 rounded-full px-3 py-1 text-[10px] font-medium ${
                    plan.popular
                      ? "bg-white/10 text-white dark:bg-black/10 dark:text-black"
                      : ""
                  }`}
                >
                  Most Popular
                </span>
              )}


              {/* ================= ICON ================= */}
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  plan.popular
                    ? "bg-white text-black dark:bg-black dark:text-white"
                    : "bg-black text-white dark:bg-white dark:text-black"
                }`}
              >
                <span className="text-sm">
                  {plan.type === "free"
                    ? "○"
                    : plan.type === "subscription"
                      ? "✦"
                      : "∞"}
                </span>
              </div>


              {/* ================= PLAN NAME ================= */}
              <h2 className="mt-6 text-lg font-semibold">
                {plan.name}
              </h2>

              <p
                className={`mt-1 text-xs ${
                  plan.popular
                    ? "text-gray-300 dark:text-gray-600"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {plan.description}
              </p>


              {/* ================= PRICE ================= */}
              <div className="mt-6 flex items-end">

                <span className="text-4xl font-bold">
                  ₹{price.toLocaleString("en-IN")}
                </span>

                <span
                  className={`mb-1 ml-2 text-xs ${
                    plan.popular
                      ? "text-gray-300 dark:text-gray-600"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {plan.type === "free"
                    ? "/forever"
                    : plan.type === "lifetime"
                      ? "one-time"
                      : `/${billing === "monthly" ? "month" : "year"}`}
                </span>

              </div>


              {/* ================= YEARLY SAVING ================= */}
              {plan.type === "subscription" &&
                billing === "yearly" && (
                  <p
                    className={`mt-2 text-[10px] font-medium ${
                      plan.popular
                        ? "text-green-400"
                        : "text-green-600 dark:text-green-400"
                    }`}
                  >
                    Save ₹99 per year
                  </p>
                )}


              {/* ================= BUTTON ================= */}
              <button
                className={`mt-7 w-full rounded-full py-3 text-xs font-semibold transition ${
                  plan.popular
                    ? "bg-white text-black hover:bg-gray-200 dark:bg-black dark:text-white dark:hover:bg-gray-800"
                    : "border border-gray-200 bg-white text-black hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800"
                }`}
              >
                {plan.button}
              </button>


              {/* ================= DIVIDER ================= */}
              <div
                className={`my-7 border-t ${
                  plan.popular
                    ? "border-white/20 dark:border-black/20"
                    : "border-gray-200 dark:border-gray-800"
                }`}
              />


              {/* ================= FEATURES ================= */}
              <div>

                <p
                  className={`mb-4 text-xs font-semibold ${
                    plan.popular
                      ? "text-gray-300 dark:text-gray-600"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  What's included
                </p>

                <ul className="space-y-4">

                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-xs"
                    >

                      <span
                        className={`mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px] ${
                          plan.popular
                            ? "border-gray-500 text-gray-300 dark:border-gray-400 dark:text-gray-600"
                            : "border-gray-300 text-gray-500 dark:border-gray-700 dark:text-gray-400"
                        }`}
                      >
                        ✓
                      </span>

                      <span>
                        {feature}
                      </span>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          );
        })}

      </div>


      {/* ================= NOTE ================= */}
      <p className="mx-auto mt-8 max-w-xl text-center text-[11px] text-gray-400">
        Lifetime is a one-time payment. No recurring charges.
      </p>

    </section>
  );
};

export default Pricing;