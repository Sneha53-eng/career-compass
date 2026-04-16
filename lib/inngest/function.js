import { db } from "@/lib/prisma";
import { inngest } from "./client";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Updated model
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash-latest",
});

export const generateIndustryInsights = inngest.createFunction(
  { name: "Generate Industry Insights" },
  { cron: "0 0 * * 0" }, // Every Sunday
  async ({ step }) => {
    
    // Get industries from DB
    const industries = await step.run("Fetch industries", async () => {
      return await db.industryInsight.findMany({
        select: { industry: true },
      });
    });

    for (const { industry } of industries) {
      try {

        const prompt = `
Analyze the current state of the ${industry} industry and return ONLY JSON.

{
  "salaryRanges":[
    {"role":"string","min":number,"max":number,"median":number,"location":"string"}
  ],
  "growthRate":number,
  "demandLevel":"High | Medium | Low",
  "topSkills":["skill1","skill2"],
  "marketOutlook":"Positive | Neutral | Negative",
  "keyTrends":["trend1","trend2"],
  "recommendedSkills":["skill1","skill2"]
}

Rules:
- Return ONLY JSON
- No markdown
- No explanation
- Include 5 roles
- Include 5 skills
`;

        const result = await step.ai.wrap(
          "gemini",
          async () => {
            return await model.generateContent(prompt);
          }
        );

        let text =
          result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        // Clean markdown if Gemini adds it
        text = text.replace(/```json|```/g, "").trim();

        let insights;

        try {
          insights = JSON.parse(text);
        } catch (err) {
          console.error("JSON Parse Failed for:", industry);
          console.log(text);
          continue;
        }

        await step.run(`Update ${industry} insights`, async () => {
          await db.industryInsight.update({
            where: { industry },
            data: {
              ...insights,
              lastUpdated: new Date(),
              nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
          });
        });

      } catch (error) {
        console.error(`Error generating insights for ${industry}:`, error);
      }
    }
  }
);
