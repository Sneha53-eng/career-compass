"use client";

import VoiceInterview from "./_components/VoiceInterview.jsx";
import { useState } from "react";
import { generateInterview, saveInterview } from "@/actions/interview";

export default function MainInterviewPage() {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const startInterview = async (selectedRole) => {
    setLoading(true);
    setRole(selectedRole);
    try {
      const q = await generateInterview(selectedRole);
      setQuestions(q);
    } catch (error) {
      console.error("Error fetching questions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = async (role, questions, answers) => {
    setLoading(true);
    try {
      const result = await saveInterview(role, questions, answers, []);
      setFeedback(result);
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save interview. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 1. SELECT ROLE (DARK THEME)
  if (!role) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col items-center justify-center p-6">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4 tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            AI Voice Interview
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mx-auto font-medium">
            Select a specialized track to begin your session.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl w-full">
          {[
            "frontend",
            "backend",
            "react",
            "full stack web developer",
            "python developer",
            "data analyst",
            "cyber security"
          ].map((r) => (
            <button
              key={r}
              onClick={() => startInterview(r)}
              className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-blue-500 hover:bg-zinc-800/80 transition-all text-left group active:scale-95"
            >
              <h3 className="text-xl font-bold text-zinc-100 group-hover:text-blue-400 capitalize mb-1">
                {r.replace(/\b\w/g, (c) => c.toUpperCase())}
              </h3>
              <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">
                10 Questions
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 2. LOADING STATE (DARK THEME)
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0b] text-white">
        <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-8 font-medium text-zinc-400 tracking-widest animate-pulse">
          ANALYZING PERFORMANCE...
        </p>
      </div>
    );
  }

  // 3. FEEDBACK REPORT (DARK THEME)
  if (feedback) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] py-12 px-4 text-zinc-100">
        <div className="max-w-5xl mx-auto">

          <div className="mb-12 text-center">
            <h1 className="text-5xl font-black mb-4">Interview Results</h1>
            <p className="text-zinc-400 text-lg 'italic italic'">
              "{feedback.feedback}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Score</p>
              <p className="text-5xl font-black text-blue-500">{feedback.score}</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Confidence</p>
              <p className="text-5xl font-black text-emerald-500">{feedback.confidence}%</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl text-center">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Communication</p>
              <p className="text-5xl font-black text-violet-500">{feedback.communication}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6 px-2">Detailed Breakdown</h2>
            {feedback.results.map((r, idx) => (
              <div key={idx} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-lg font-bold max-w-2xl">
                    <span className="text-zinc-600 mr-2">#{idx + 1}</span> {r.question}
                  </p>
                  <div className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    r.isCorrect ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                  }`}>
                    {r.isCorrect ? "CORRECT" : "REVIEW"}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                    <p className="text-[10px] font-black text-zinc-500 uppercase mb-2">Your Answer</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">{r.userAnswer}</p>
                  </div>
                  <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/20">
                    <p className="text-[10px] font-black text-blue-400 uppercase mb-2">Ideal Answer</p>
                    <p className="text-sm text-blue-100/80 leading-relaxed">{r.correctAnswer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => window.location.reload()}
            className="mt-12 w-full py-5 bg-white text-black rounded-2xl font-bold text-xl hover:bg-zinc-200 transition-all shadow-2xl"
          >
            Start New Interview
          </button>
        </div>
      </div>
    );
  }

  // 4. THE LIVE INTERVIEW COMPONENT
  return (
    <div className="min-h-screen bg-[#0a0a0b]">
      <VoiceInterview questions={questions} role={role} onFinish={handleFinish} />
    </div>
  );
}