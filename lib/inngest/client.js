import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "sensai-project-jas", // Unique app ID
 
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
