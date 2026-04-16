import { db } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { score, total } = await req.json();

    await db.codingScore.create({
      data: { score, total },
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false });
  }
}