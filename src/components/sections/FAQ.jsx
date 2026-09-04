import {  Minus, Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What is Vocabfy?",
    answer:
      "Vocabfy is a vocabulary learning platform designed to help you discover, practice, and remember useful words through consistent learning.",
  },
  {
    question: "What is included in the free plan?",
    answer:
      "The free plan gives you access to essential vocabulary learning features so you can start improving your vocabulary without a subscription.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes. You can cancel your subscription whenever you want. Your Pro features will remain available until the end of your current billing period.",
  },
  {
    question: "Can I switch between Monthly and Annual plans?",
    answer:
      "Yes. You can change your billing plan based on your needs. Your account and learning progress will remain intact.",
  },
  {
    question: "Is my vocabulary progress saved?",
    answer:
      "Yes. Your learning progress is connected to your account, allowing you to continue from where you stopped.",
  },
  {
    question: "How can I contact support?",
    answer:
      "If you need help, you can contact the Vocabfy support team through the Contact page.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white px-6 py-20 text-gray-900 dark:bg-gray-950 dark:text-white sm:py-24">
      <div className="mx-auto max-w-4xl">

        {/* ================= HEADER ================= */}
        <div className="text-center">

          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-black">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            FAQ
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Frequently asked
            <span className="block text-gray-400">
              questions.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-500 dark:text-gray-400">
            Everything you need to know about Vocabfy and your
            learning journey.
          </p>

        </div>


        {/* ================= FAQ LIST ================= */}
        <div className="mt-14">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-gray-200 dark:border-gray-800"
              >

                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="group flex w-full items-center gap-5 py-6 text-left"
                >

                  <span
                    className={`flex-1 text-sm font-medium transition-colors sm:text-base ${
                      isOpen
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-600 group-hover:text-gray-900 dark:text-gray-300 dark:group-hover:text-white"
                    }`}
                  >
                    {faq.question}
                  </span>


                  {/* + / - Icon */}
                  <span
                    className=" flex h-8 w-8 shrink-0 items-center justify-center  text-lg font-light transition-all duration-300 ">
                    {isOpen ? (  <>  <Minus className="text-black"/>  </>   ) : (  <>  <Plus  className="text-gray-500"/>  </>  )}
                  </span>

                </button>


                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">

                    <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-gray-500 dark:text-gray-400">
                      {faq.answer}
                    </p>

                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default FAQ;