import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/data/seed";
import { connectToDatabase } from "@/lib/db/mongodb";
import { isRateLimited } from "@/lib/security/rateLimit";
import { EnquiryModel } from "@/models/Enquiry";

const EnquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z
    .string()
    .trim()
    .max(254)
    .email("Invalid email")
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().min(6, "Valid phone number is required").max(30),
  subject: z.string().trim().min(2, "Subject is required").max(150),
  message: z.string().trim().min(5, "Message is required").max(5000),
  type: z.enum(["general", "careers", "franchise"]).default("general"),
  consent: z.literal(true),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  if (isRateLimited(request, "enquiries")) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const parsed = EnquirySchema.safeParse(
    await request.json().catch(() => null)
  );
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input" },
      { status: 400 }
    );
  }

  const { website, ...enquiry } = parsed.data;
  // Honeypot: real visitors never see this field, so quietly drop bots.
  if (website) return NextResponse.json({ ok: true });

  try {
    // Never report success unless the enquiry has actually been stored.
    const db = await connectToDatabase();
    if (!db) throw new Error("Database unavailable");
    await EnquiryModel.create(enquiry);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry was not saved:", error);
    return NextResponse.json(
      {
        error: `We couldn't send your enquiry. Please email ${SITE_CONFIG.email} instead.`,
      },
      { status: 503 }
    );
  }
}
