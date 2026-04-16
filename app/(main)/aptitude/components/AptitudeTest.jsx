"use client";

import { useState } from "react";
import { aptitudeQuestions } from "../../../../actions/aptitude";
import Question from "./Question";
import ProgressBar from "./ProgressBar";

export default function AptitudeTest() {
  const [questions, setQuestions] = useState([]); // 20 random questions
  const [currentIndex, setCurrentIndex] = useState(null); 
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [answersRecord, setAnswersRecord] = useState([]); // store user answers

  const total = 20; // fixed 20 questions

  // Pick 20 random questions on first start
  const handleStart = () => {
    const shuffled = [...aptitudeQuestions].sort(() => 0.5 - Math.random());
    const selected20 = shuffled.slice(0, total);
    setQuestions(selected20);
    setCurrentIndex(0);
  };

  const handleSelect = (option) => setSelected(option);

  const handleNext = () => {
    const updatedAnswers = [
      ...answersRecord,
      { 
        question: questions[currentIndex].question,
        selected,
        correct: questions[currentIndex].answer,
        explanation: questions[currentIndex].explanation
      }
    ];
    setAnswersRecord(updatedAnswers);

    if (selected === questions[currentIndex].answer) setScore(score + 1);

    setSelected(null);

    if (currentIndex + 1 < total) setCurrentIndex(currentIndex + 1);
    else {
      setShowResult(true);
      saveScoreToDB(score + (selected === questions[currentIndex].answer ? 1 : 0)); // save final score
    }
  };

  const handleRetry = () => {
    setQuestions([]);
    setCurrentIndex(null);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setAnswersRecord([]);
  };

  // ---------------- SAVE SCORE TO DATABASE ----------------
  const saveScoreToDB = async (finalScore) => {
    try {
      await fetch("/api/save-score", { // your API route
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ score: finalScore, total }),
      });
      console.log("Score saved successfully!");
    } catch (error) {
      console.error("Error saving score:", error);
    }
  };

  // Result component
  const Result = ({ answers, score, total, onRetry }) => {
    return (
      <div className="flex flex-col items-center justify-start min-h-screen bg-gray-900 text-white pt-20 px-6">
        <h2 className="text-5xl font-bold mb-8">Your Score: {score} / {total}</h2>
        <div className="w-full max-w-4xl mt-4 space-y-4">
          {answers.map((ans, idx) => (
            <div key={idx} className="border-b border-gray-700 py-4">
              <p className="font-semibold">{idx + 1}. {ans.question}</p>
              <p>
                Your answer: <span className={ans.selected === ans.correct ? "text-green-400" : "text-red-500"}>{ans.selected}</span>
              </p>
              {ans.selected !== ans.correct && (
                <p>Correct answer: <span className="text-green-400">{ans.correct}</span></p>
              )}
              <p className="text-gray-300">Explanation: {ans.explanation}</p>
            </div>
          ))}
        </div>
        <button
          onClick={onRetry}
          className="mt-8 px-10 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition text-lg"
        >
          Retry
        </button>
      </div>
    );
  };

  // ---------------- START SCREEN ----------------
  if (currentIndex === null) {
    return (
      <div className="h-screen bg-gray-900 flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-4xl font-bold mb-6">Placement Aptitude Test</h1>
        <button
          onClick={handleStart}
          className="px-10 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition text-lg font-semibold"
        >
          Start Test
        </button>
      </div>
    );
  }

  // ---------------- QUIZ IN PROGRESS ----------------
  if (!showResult) {
    return (
      <div className="h-screen bg-gray-900 flex flex-col items-center justify-center text-white px-4">
        <ProgressBar current={currentIndex + 1} total={total} />
        <Question
          question={questions[currentIndex].question}
          options={questions[currentIndex].options}
          selected={selected}
          onSelect={handleSelect}
        />
        <button
          onClick={handleNext}
          disabled={!selected}
          className="mt-6 w-full py-4 bg-blue-600 rounded-xl disabled:bg-gray-600 hover:bg-blue-700 transition text-lg font-semibold"
        >
          {currentIndex + 1 === total ? "Finish" : "Next"}
        </button>
      </div>
    );
  }

  // ---------------- FINAL RESULT ----------------
  return <Result answers={answersRecord} score={score} total={total} onRetry={handleRetry} />;
}