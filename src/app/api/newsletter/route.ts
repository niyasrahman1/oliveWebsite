import { NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/db/mongodb";
import { isRateLimited } from "@/lib/security/rateLimit";
import { SubscriberModel } from "@/models/Subscriber";

const SubscribeSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).email("Invalid email"),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  if (isRateLimited(request, "newsletter")) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const parsed = SubscribeSchema.safeParse(
    await request.json().catch(() => null)
  );
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const { email, website } = parsed.data;
  // Honeypot: real visitors never see this field, so quietly drop bots.
  if (website) return NextResponse.json({ ok: true });

  try {
    const db = await connectToDatabase();
    if (!db) throw new Error("Database unavailable");
    await SubscriberModel.updateOne(
      { email },
      { $setOnInsert: { email } },
      { upsert: true }
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter signup was not saved:", error);
    return NextResponse.json(
      { error: "We couldn't sign you up right now. Please try again later." },
      { status: 503 }
    );
  }
}
