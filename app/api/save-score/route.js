import { db } from "@/lib/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("DATA RECEIVED:", body);

    const { score, total } = body;

    await db.score.create({
      data: { score, total },
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("DB ERROR:", error);
    return Response.json({ success: false });
  }
}