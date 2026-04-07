"use client";

import Link from "next/link";
import { useState } from "react";

type FieldType = "text" | "textarea" | "choice" | "file";

interface Question {
  id: string;
  type: FieldType;
  label: string;
  placeholder: string;
  options: string[];
  required: boolean;
}

const defaultQuestions: Question[] = [
  {
    id: "q1",
    type: "text",
    label: "Project name",
    placeholder: "e.g. Spring 2026 Campaign",
    options: [],
    required: true,
  },
  {
    id: "q2",
    type: "textarea",
    label: "What is the goal of this project?",
    placeholder: "Describe the business objective...",
    options: [],
    required: true,
  },
  {
    id: "q3",
    type: "textarea",
    label: "Who is your target audience?",
    placeholder: "Age, interests, location, pain points...",
    options: [],
    required: true,
  },
  {
    id: "q4",
    type: "choice",
    label: "What is the project budget range?",
    placeholder: "",
    options: ["Under $2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+"],
    required: false,
  },
  {
    id: "q5",
    type: "file",
    label: "Upload any brand assets or inspiration",
    placeholder: "Logos, mood boards, reference images...",
    options: [],
    required: false,
  },
];

const typeLabels: Record<FieldType, string> = {
  text: "Short Text",
  textarea: "Long Text",
  choice: "Multiple Choice",
  file: "File Upload",
};

const typeIcons: Record<FieldType, string> = {
  text: "T",
  textarea: "¶",
  choice: "☑",
  file: "↑",
};

export default function NewTemplatePage() {
  const [templateName, setTemplateName] = useState("Brand Identity Brief");
  const [clientTitle, setClientTitle] = useState(
    "Tell us about your brand project"
  );
  const [questions, setQuestions] = useState<Question[]>(defaultQuestions);
  const [saved, setSaved] = useState(false);

  const addQuestion = (type: FieldType) => {
    const newQ: Question = {
      id: `q${Date.now()}`,
      type,
      label: "New question",
      placeholder: "Your answer...",
      options: type === "choice" ? ["Option 1", "Option 2"] : [],
      required: false,
    };
    setQuestions([...questions, newQ]);
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm">
              ← Dashboard
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-sm font-medium text-gray-700">
              New Template
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                saved
                  ? "bg-emerald-500 text-white"
                  : "bg-amber-500 hover:bg-amber-600 text-white"
              }`}
            >
              {saved ? "✓ Saved!" : "Save Template"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Settings */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-semibold text-gray-900 mb-4">
                Template Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Internal template name
                  </label>
                  <input
                    type="text"
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Client-facing title
                  </label>
                  <input
                    type="text"
                    value={clientTitle}
                    onChange={(e) => setClientTitle(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Shown at the top of the client brief form
                  </p>
                </div>
              </div>
            </div>

            {/* Add question */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-semibold text-gray-900 mb-3">
                Add Question
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {(["text", "textarea", "choice", "file"] as FieldType[]).map(
                  (type) => (
                    <button
                      key={type}
                      onClick={() => addQuestion(type)}
                      className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-gray-200 hover:border-amber-400 hover:bg-amber-50 transition-colors text-center"
                    >
                      <span className="text-lg text-amber-500 font-bold">
                        {typeIcons[type]}
                      </span>
                      <span className="text-xs text-gray-600">
                        {typeLabels[type]}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Preview link */}
            <div className="bg-amber-50 rounded-xl border border-amber-100 p-4">
              <p className="text-xs font-medium text-amber-800 mb-2">
                Client preview link
              </p>
              <p className="text-xs text-amber-600 font-mono bg-white rounded-lg px-3 py-2 border border-amber-100 break-all">
                briefkit.io/brief/abc123
              </p>
              <Link
                href="/brief/demo-abc123"
                className="block text-center mt-3 text-xs font-medium text-amber-700 hover:text-amber-900 underline"
              >
                Preview client view →
              </Link>
            </div>
          </div>

          {/* Right: Questions */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-gray-900">Questions</h2>
              <p className="text-sm text-gray-500">
                {questions.length} question{questions.length !== 1 ? "s" : ""} · Drag to reorder
              </p>
            </div>

            <div className="space-y-3">
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-5"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-400">
                        {index + 1}
                      </span>
                      <span className="bg-amber-100 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-full">
                        {typeLabels[q.type]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={q.required}
                          onChange={(e) =>
                            updateQuestion(q.id, {
                              required: e.target.checked,
                            })
                          }
                          className="accent-amber-500"
                        />
                        Required
                      </label>
                      <button
                        onClick={() => removeQuestion(q.id)}
                        className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={q.label}
                    onChange={(e) =>
                      updateQuestion(q.id, { label: e.target.value })
                    }
                    className="w-full font-medium text-gray-900 bg-transparent border-0 border-b border-dashed border-gray-200 pb-2 mb-3 focus:outline-none focus:border-amber-500 text-sm"
                    placeholder="Question label..."
                  />

                  {q.type === "text" && (
                    <div className="h-9 bg-gray-50 rounded-lg border border-gray-100 flex items-center px-3">
                      <span className="text-xs text-gray-300">
                        {q.placeholder || "Short text answer..."}
                      </span>
                    </div>
                  )}

                  {q.type === "textarea" && (
                    <div className="h-16 bg-gray-50 rounded-lg border border-gray-100 flex items-start px-3 pt-3">
                      <span className="text-xs text-gray-300">
                        {q.placeholder || "Long text answer..."}
                      </span>
                    </div>
                  )}

                  {q.type === "choice" && (
                    <div className="space-y-1.5">
                      {q.options.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full border-2 border-gray-200 flex-shrink-0"></div>
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => {
                              const newOptions = [...q.options];
                              newOptions[i] = e.target.value;
                              updateQuestion(q.id, { options: newOptions });
                            }}
                            className="text-sm text-gray-600 bg-transparent border-0 border-b border-dashed border-gray-100 focus:outline-none focus:border-amber-400 flex-1"
                          />
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          updateQuestion(q.id, {
                            options: [
                              ...q.options,
                              `Option ${q.options.length + 1}`,
                            ],
                          })
                        }
                        className="text-xs text-amber-600 hover:text-amber-700 mt-1"
                      >
                        + Add option
                      </button>
                    </div>
                  )}

                  {q.type === "file" && (
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                      <p className="text-xs text-gray-400">
                        📎 File upload field
                      </p>
                      <p className="text-xs text-gray-300 mt-0.5">
                        Accepts images, PDFs, and documents
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => addQuestion("text")}
              className="mt-4 w-full border-2 border-dashed border-gray-200 hover:border-amber-400 hover:bg-amber-50/50 text-gray-400 hover:text-amber-600 rounded-xl py-4 text-sm font-medium transition-colors"
            >
              + Add question
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
