"use client";

import { useState } from "react";

const briefData = {
  agencyName: "Welike Inc.",
  clientTitle: "Tell us about your brand project",
  clientSubtitle:
    "This brief helps us understand your goals so we can deliver work you'll love. Takes about 5–7 minutes.",
  questions: [
    {
      id: "q1",
      type: "text",
      label: "What is your company or product name?",
      placeholder: "e.g. Oakwood Coffee Co.",
      required: true,
    },
    {
      id: "q2",
      type: "textarea",
      label: "Describe your business in 2–3 sentences",
      placeholder:
        "What do you do, who do you serve, and what makes you different?",
      required: true,
    },
    {
      id: "q3",
      type: "textarea",
      label: "What is the goal of this project?",
      placeholder:
        "e.g. We need a new visual identity that reflects our move upmarket...",
      required: true,
    },
    {
      id: "q4",
      type: "textarea",
      label: "Who is your target audience?",
      placeholder:
        "Age range, location, interests, job title, what they care about...",
      required: true,
    },
    {
      id: "q5",
      type: "choice",
      label: "What is your budget range for this project?",
      options: ["Under $2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+", "Not sure yet"],
      required: false,
    },
    {
      id: "q6",
      type: "choice",
      label: "What is your ideal timeline?",
      options: [
        "ASAP (within 2 weeks)",
        "1 month",
        "2–3 months",
        "No hard deadline",
      ],
      required: true,
    },
    {
      id: "q7",
      type: "textarea",
      label: "Share 3 brands or designs you admire and why",
      placeholder:
        "e.g. Notion — clean, minimal, professional. Mailchimp — playful but trustworthy...",
      required: false,
    },
    {
      id: "q8",
      type: "textarea",
      label: "Is there anything else we should know?",
      placeholder: "Any constraints, special requests, or context that would help...",
      required: false,
    },
  ],
};

type Answers = Record<string, string>;

export default function BriefPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = briefData.questions;
  const total = questions.length;
  const current = questions[currentStep];
  const progress = Math.round((currentStep / total) * 100);

  const handleNext = () => {
    if (currentStep < total - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const canProceed =
    !current?.required ||
    (answers[current?.id] && answers[current?.id].trim() !== "");

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Brief submitted!
          </h1>
          <p className="text-gray-500 mb-2">
            Thanks for taking the time to fill this out. The team at{" "}
            <strong>{briefData.agencyName}</strong> will review your brief and
            be in touch within 1–2 business days.
          </p>
          <p className="text-gray-400 text-sm mt-6">
            Powered by BriefKit
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-4 py-5 border-b border-gray-100">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-gray-900">
              {briefData.agencyName}
            </span>
            <span className="text-sm text-gray-400">
              {currentStep + 1} of {total}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col px-4 py-8 sm:py-12">
        {currentStep === 0 ? (
          /* Intro step */
          <div className="max-w-lg mx-auto w-full">
            <div className="mb-8">
              <div className="text-4xl mb-4">📋</div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                {briefData.clientTitle}
              </h1>
              <p className="text-gray-500 leading-relaxed">
                {briefData.clientSubtitle}
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Takes 5–7 minutes",
                "No account needed",
                "Your answers go directly to the team",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-600 text-xs">✓</span>
                  </div>
                  <span className="text-gray-600 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 rounded-xl text-lg transition-colors"
            >
              Let&apos;s get started →
            </button>
          </div>
        ) : (
          /* Question step */
          <div className="max-w-lg mx-auto w-full flex flex-col flex-1">
            <div className="flex-1">
              <div className="text-xs font-semibold text-amber-500 uppercase tracking-wide mb-2">
                Question {currentStep} of {total - 1}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
                {current.label}
                {current.required && (
                  <span className="text-amber-500 ml-1">*</span>
                )}
              </h2>

              {current.type === "text" && (
                <input
                  type="text"
                  value={answers[current.id] || ""}
                  onChange={(e) =>
                    setAnswers({ ...answers, [current.id]: e.target.value })
                  }
                  placeholder={current.placeholder}
                  className="w-full border-2 border-gray-200 focus:border-amber-500 rounded-xl px-4 py-3.5 text-gray-900 placeholder-gray-300 focus:outline-none text-base"
                  autoFocus
                />
              )}

              {current.type === "textarea" && (
                <textarea
                  value={answers[current.id] || ""}
                  onChange={(e) =>
                    setAnswers({ ...answers, [current.id]: e.target.value })
                  }
                  placeholder={current.placeholder}
                  rows={5}
                  className="w-full border-2 border-gray-200 focus:border-amber-500 rounded-xl px-4 py-3.5 text-gray-900 placeholder-gray-300 focus:outline-none resize-none text-base"
                  autoFocus
                />
              )}

              {current.type === "choice" && current.options && (
                <div className="space-y-3">
                  {current.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() =>
                        setAnswers({ ...answers, [current.id]: opt })
                      }
                      className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all text-base font-medium ${
                        answers[current.id] === opt
                          ? "border-amber-500 bg-amber-50 text-amber-800"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 ${
                          answers[current.id] === opt
                            ? "border-amber-500 bg-amber-500"
                            : "border-gray-300"
                        }`}
                      >
                        {answers[current.id] === opt && (
                          <span className="w-2 h-2 bg-white rounded-full block" />
                        )}
                      </span>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Nav buttons */}
            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="flex-shrink-0 border-2 border-gray-200 text-gray-600 font-medium px-5 py-4 rounded-xl hover:border-gray-300 transition-colors"
                >
                  ←
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={`flex-1 font-semibold py-4 rounded-xl text-base transition-colors ${
                  canProceed
                    ? "bg-amber-500 hover:bg-amber-600 text-white"
                    : "bg-gray-100 text-gray-300 cursor-not-allowed"
                }`}
              >
                {currentStep === total - 1 ? "Submit brief ✓" : "Continue →"}
              </button>
            </div>

            {!current.required && (
              <button
                onClick={handleNext}
                className="mt-3 w-full text-sm text-gray-400 hover:text-gray-600 transition-colors py-2"
              >
                Skip this question
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-4 py-4 text-center border-t border-gray-50">
        <p className="text-xs text-gray-300">
          Powered by{" "}
          <a href="/" className="text-amber-400 hover:text-amber-500">
            BriefKit
          </a>
        </p>
      </footer>
    </div>
  );
}
