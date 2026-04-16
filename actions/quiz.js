"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const model = genAI
  ? genAI.getGenerativeModel({ model: "gemini-1.5-flash" })
  : null;

/* ------------------------------- */
/* Generate Quiz */
/* ------------------------------- */

export async function generateQuiz(course) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // find user
  let user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  // create user if not exists
  if (!user) {
    user = await db.user.create({
      data: {
        clerkUserId: userId,
      },
    });
  }

  const prompt = `
Generate 10 multiple choice questions about ${course}.

Return JSON format:

{
 "questions":[
  {
   "question":"string",
   "options":["A","B","C","D"],
   "correctAnswer":"string"
  }
 ]
}
`;

  try {
    if (!model) throw new Error("AI not available");

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const cleaned = text.replace(/```json|```/g, "").trim();

    const quiz = JSON.parse(cleaned);

    return quiz.questions;
  } catch (error) {
    console.log("Using fallback questions");

    return [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyperlinks Text Mark Language",
          "Home Tool Markup Language",
        ],
        correctAnswer: "Hyper Text Markup Language",
      },
      {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        correctAnswer: "CSS",
      },
      {
        question: "What does SQL stand for?",
        options: [
          "Structured Query Language",
          "Strong Question Language",
          "Structured Queue Language",
          "Simple Query Language",
        ],
        correctAnswer: "Structured Query Language",
      },
    ];
  }
}

/* ------------------------------- */
/* Save Quiz Result */
/* ------------------------------- */

export async function saveQuizResult(course, questions, answers) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  let user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    user = await db.user.create({
      data: {
        clerkUserId: userId,
      },
    });
  }

  let score = 0;

  questions.forEach((q, index) => {
    if (q.correctAnswer === answers[index]) {
      score++;
    }
  });

  const assessment = await db.assessment.create({
    data: {
      userId: user.id,
      course: course,
      quizScore: score,
      questions: questions,
    },
  });

  return assessment;
}

/* ------------------------------- */
/* Get Quiz History */
/* ------------------------------- */

export async function getAssessments() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  let user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    user = await db.user.create({
      data: {
        clerkUserId: userId,
      },
    });
  }

  const assessments = await db.assessment.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return assessments;
}