"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Mic, Square, ChevronRight, CheckCircle, Loader2 } from "lucide-react";

export default function VoiceInterview({ questions = [], role, onFinish }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const recognitionRef = useRef(null);
  const questionIndexRef = useRef(0);
  const startingRef = useRef(false);

  useEffect(() => {
    questionIndexRef.current = currentQuestion;
  }, [currentQuestion]);

  useEffect(() => {
    if (questions.length && answers.length === 0) {
      setAnswers(new Array(questions.length).fill(""));
    }
  }, [questions]);

  const updateTranscript = useCallback((transcript) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[questionIndexRef.current] = transcript;
      return updated;
    });
  }, []);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Please use Google Chrome for voice interview.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      updateTranscript(transcript);
    };

    // FIX: completely ignore browser errors
    recognition.onerror = () => {};

    recognition.onend = () => {
      setIsListening(false);
      startingRef.current = false;
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, [updateTranscript]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    if (startingRef.current) return;

    try {
      startingRef.current = true;
      recognitionRef.current.start();
      setIsListening(true);
    } catch {}
  };

  const handleNext = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handleFinish = async () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setIsProcessing(true);

    try {
      await onFinish(role, questions, answers);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0b] text-white p-6">
      <div className="w-full max-w-4xl space-y-10">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
          <h1 className="text-3xl font-bold text-blue-500 capitalize">
            {role} Interview
          </h1>

          <div className="bg-zinc-900 px-4 py-2 rounded-lg font-mono text-zinc-400">
            Question {currentQuestion + 1} / {questions.length}
          </div>
        </div>

        <div className="text-center py-6">
          <h2 className="text-3xl md:text-4xl font-semibold leading-relaxed">
            {questions[currentQuestion]?.question}
          </h2>
        </div>

        <div
          className={`p-8 rounded-3xl border-2 transition-all min-h-[220px] flex items-center justify-center ${
            isListening
              ? "border-blue-500 bg-blue-500/5 shadow-2xl"
              : "border-zinc-800 bg-zinc-900/30"
          }`}
        >
          <p
            className={`text-2xl text-center leading-relaxed ${
              answers[currentQuestion]
                ? "text-zinc-100"
                : "text-zinc-600 italic"
            }`}
          >
            {answers[currentQuestion] ||
              (isListening
                ? "Listening..."
                : "Tap 'Start Speaking' to answer.")}
          </p>
        </div>

        <div className="flex justify-between items-center pt-8">
          <button
            onClick={toggleListening}
            className={`flex items-center gap-3 px-10 py-5 rounded-2xl font-bold transition-all transform active:scale-95 ${
              isListening
                ? "bg-red-500 shadow-red-500/20 shadow-lg"
                : "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20 shadow-lg"
            }`}
          >
            {isListening ? (
              <Square size={22} fill="currentColor" />
            ) : (
              <Mic size={22} />
            )}
            {isListening ? "Stop Recording" : "Start Speaking"}
          </button>

          <div className="flex gap-4">
            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-zinc-100 text-black px-10 py-5 rounded-2xl font-bold hover:bg-white transition-all shadow-xl"
              >
                Next <ChevronRight size={22} />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={isProcessing}
                className="flex items-center gap-2 bg-emerald-600 px-10 py-5 rounded-2xl font-bold hover:bg-emerald-500 transition-all disabled:opacity-50 shadow-lg"
              >
                {isProcessing ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <CheckCircle size={22} />
                )}
                Finish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}