"use server";

import { db } from "@/lib/prisma";
import pdf from "pdf-parse-fork";
import { auth } from "@clerk/nextjs/server";

export async function checkATSScore(formData) {
  try {

    const file = formData.get("resume");

    if (!file || file.size === 0) {
      return { success: false, error: "File not detected." };
    }

    // Accept only PDF
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return { success: false, error: "Wrong PDF. Please upload a valid resume." };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const data = await pdf(buffer);

    const text = data.text.toLowerCase();

    if (!text || text.length < 150) {
      return { success: false, error: "Wrong PDF. Document appears empty." };
    }

    /* -------------------------------------------
       RESUME AUTHENTICITY DETECTION ENGINE
    -------------------------------------------- */

    const resumeSignals = [
      "education",
      "experience",
      "skills",
      "projects",
      "summary",
      "objective",
      "internship",
      "work experience"
    ];

    const foundSignals = resumeSignals.filter(signal =>
      text.includes(signal)
    );

    const emailPattern = /\S+@\S+\.\S+/;
    const phonePattern = /\+?\d[\d\s\-]{8,15}/;

    const hasEmail = emailPattern.test(text);
    const hasPhone = phonePattern.test(text);

    let resumeScore = 0;

    resumeScore += foundSignals.length * 2;
    if (hasEmail) resumeScore += 2;
    if (hasPhone) resumeScore += 2;

    // If resume signals are too low → reject PDF
    if (resumeScore < 6) {
      return {
        success: false,
        error: "Wrong PDF. This does not appear to be a resume."
      };
    }

    /* -------------------------------------------
       ORIGINAL ATS ANALYSIS
    -------------------------------------------- */

    const pros = [];
    const cons = [];
    const improvements = [];

    let score = 72;

    // Structure
    if (text.includes("education") && (text.includes("experience") || text.includes("projects"))) {
      pros.push("Standard hierarchical structure detected, ensuring high parse-rate.");
    } else {
      cons.push("Non-standard section headers.");
      improvements.push("Use standard headers like 'Work Experience' instead of creative titles.");
    }

    // Impact metrics
    const metricsMatch = text.match(/\d+%|\d+x|\$\d+|reduced|increased|optimized/g);

    if (metricsMatch && metricsMatch.length > 2) {
      pros.push(`Quantifiable impact detected (${metricsMatch.length} key metrics found).`);
      score += 12;
    } else {
      cons.push("Descriptive rather than result-oriented bullet points.");
    }

    // Skills
    const modernKeywords = [
      "aws",
      "docker",
      "react",
      "next.js",
      "kubernetes",
      "typescript",
      "ci/cd",
      "python",
      "system design"
    ];

    const foundKeywords = modernKeywords.filter(k => text.includes(k));

    if (foundKeywords.length > 3) {
      pros.push(`Modern tech-stack alignment: ${foundKeywords.slice(0, 3).join(", ")}.`);
      score += 10;
    } else {
      cons.push("Skill density is below competitive threshold for Tier-1 tech.");
      improvements.push("Incorporate keywords like 'System Design', 'Scalability', or 'Cloud Architecture'.");
    }

    // Length check
    if (text.length > 5000) {
      cons.push("Document length exceeds optimal 2-page scanning limit.");
      improvements.push("Condense older roles to focus strictly on relevant high-impact achievements.");
    }

    const finalScore = Math.min(score, 100);

    /* -------------------------------------------
       SAVE ATS SCORE TO DATABASE
    -------------------------------------------- */

    const { userId } = await auth();

    if (userId) {
      const user = await db.user.findUnique({
        where: { clerkUserId: userId }
      });

      if (user) {
        await db.aTSScore.create({
          data: {
            userId: user.id,
            score: finalScore,
            pros: pros,
            cons: cons
          }
        });
      }
    }

    return {
      success: true,
      data: {
        score: finalScore,
        pros,
        cons,
        improvements
      }
    };

  } catch (error) {
    return {
      success: false,
      error: "System Error: " + error.message
    };
  }
}