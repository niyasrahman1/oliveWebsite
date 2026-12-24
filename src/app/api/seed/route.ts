import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongodb";
import { BranchModel } from "@/models/Branch";
import { MenuItemModel } from "@/models/MenuItem";
import { OfferModel } from "@/models/Offer";
import {
  SEED_BRANCHES,
  SEED_MENU_ITEMS,
  SEED_OFFERS,
} from "@/lib/data/seed";

const digest = (value: string) => createHash("sha256").update(value).digest();

export async function POST(request: Request) {
  // Off unless SEED_SECRET is set, and only for callers who know it.
  const secret = process.env.SEED_SECRET;
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(digest(auth), digest(`Bearer ${secret}`))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const db = await connectToDatabase();
  if (!db) {
    return NextResponse.json(
      { error: "MONGODB_URI is not configured." },
      { status: 500 }
    );
  }

  const branchCount = await BranchModel.countDocuments();
  if (branchCount === 0) {
    await BranchModel.insertMany(SEED_BRANCHES);
  }

  const menuCount = await MenuItemModel.countDocuments();
  if (menuCount === 0) {
    await MenuItemModel.insertMany(SEED_MENU_ITEMS);
  }

  const offerCount = await OfferModel.countDocuments();
  if (offerCount === 0) {
    await OfferModel.insertMany(SEED_OFFERS);
  }

  return NextResponse.json({
    ok: true,
    message: "Database seeded successfully (skipped non-empty collections).",
  });
}
