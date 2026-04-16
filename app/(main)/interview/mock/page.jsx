"use client";

import { useState } from "react";
import VoiceInterview from "../_components/VoiceInterview.jsx";
import { generateInterview, saveInterview } from "@/actions/interview"; // Changed evaluateAndSave back to saveInterview

export default function MockInterviewPage() {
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
      // We call saveInterview which evaluates and stores in DB
      const result = await saveInterview(role, questions, answers);
      setFeedback(result);
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to save interview. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // --- STEP 1: SELECT ROLE ---
  if (!role) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 font-sans">
        <div className="text-center mb-12 text-slate-900">
          <h1 className="text-5xl font-black mb-4 tracking-tight">
            AI Voice Interview
          </h1>
          <p className="text-slate-500 text-lg max-w-md mx-auto">
            Select your professional path and start a real-time voice-to-text technical assessment.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
          {["frontend", "backend", "react", "datascientist"].map((r) => (
            <button
              key={r}
              onClick={() => startInterview(r)}
              className="p-10 bg-white border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-blue-500 transition-all text-left group active:scale-95"
            >
              <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 capitalize mb-2">
                {r === "datascientist" ? "Data Scientist" : r}
              </h3>
              <p className="text-slate-400 font-medium italic">Click to start 10 questions</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-slate-900">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-6 font-bold text-xl animate-pulse">Processing your results...</p>
      </div>
    );
  }

  // --- STEP 2: FEEDBACK RESULTS ---
  if (feedback) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans text-slate-900">
        <div className="max-w-5xl mx-auto bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100">
          
          <div className="bg-slate-900 p-12 text-center text-white">
            <h1 className="text-4xl font-black mb-4">Performance Report</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">{feedback.feedback}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 -mt-10">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Total Score</p>
              <p className="text-5xl font-black text-blue-600">{feedback.score}<span className="text-xl text-slate-300">/{questions.length * 10}</span></p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Confidence</p>
              <p className="text-5xl font-black text-green-500">{feedback.confidence}%</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Communication</p>
              <p className="text-5xl font-black text-purple-500">{feedback.communication}</p>
            </div>
          </div>

          <div className="px-10 pb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              Detailed Question Analysis
            </h2>
            
            <div className="space-y-6">
              {feedback.results.map((r, idx) => (
                <div key={idx} className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                  <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 text-slate-900">
                    <p className="text-xl font-bold">
                      <span className="text-blue-600 mr-2">Q{idx + 1}.</span> {r.question}
                    </p>
                    <span className={`px-4 py-1 rounded-full text-sm font-bold h-fit w-fit ${
                      r.isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      Marks: {r.marks}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <p className="text-xs font-black text-slate-400 uppercase">Your Answer</p>
                      <p className="text-slate-700 font-medium bg-white p-4 rounded-xl border border-slate-200">
                        {r.userAnswer}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-black text-slate-400 uppercase">Correct Reference</p>
                      <p className="text-slate-700 font-medium bg-blue-50 p-4 rounded-xl border border-blue-100 italic">
                        {r.correctAnswer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => window.location.reload()}
              className="mt-12 w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-xl hover:bg-slate-800 transition-all shadow-xl"
            >
              Retake Interview
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STEP 3: RUN INTERVIEW ---
  return (
    <div className="min-h-screen bg-slate-50">
       <VoiceInterview questions={questions} role={role} onFinish={handleFinish} />
    </div>
  );
}