import { connectToDatabase } from "@/lib/db/mongodb";
import { BranchModel, type IBranch } from "@/models/Branch";
import { MenuItemModel, type IMenuItem } from "@/models/MenuItem";
import { OfferModel, type IOffer } from "@/models/Offer";
import {
  SEED_BRANCHES,
  SEED_MENU_ITEMS,
  SEED_OFFERS,
} from "@/lib/data/seed";

export async function getActiveBranches(): Promise<IBranch[]> {
  const db = await connectToDatabase();
  if (!db) {
    return SEED_BRANCHES.filter((b) => b.status === "active");
  }

  const count = await BranchModel.countDocuments();
  if (count === 0) {
    await BranchModel.insertMany(SEED_BRANCHES);
  }

  const branches = await BranchModel.find({ status: "active" })
    .sort({ displayOrder: 1 })
    .lean<IBranch[]>();
  return JSON.parse(JSON.stringify(branches));
}

export async function getBranchBySlug(slug: string): Promise<IBranch | null> {
  const db = await connectToDatabase();
  if (!db) {
    return SEED_BRANCHES.find((b) => b.slug === slug) ?? null;
  }

  const branch = await BranchModel.findOne({ slug }).lean<IBranch | null>();
  return branch ? JSON.parse(JSON.stringify(branch)) : null;
}

export async function getMenuItems(): Promise<IMenuItem[]> {
  const db = await connectToDatabase();
  if (!db) {
    return SEED_MENU_ITEMS;
  }

  const count = await MenuItemModel.countDocuments();
  if (count === 0) {
    await MenuItemModel.insertMany(SEED_MENU_ITEMS);
  }

  const items = await MenuItemModel.find()
    .sort({ displayOrder: 1 })
    .lean<IMenuItem[]>();
  return JSON.parse(JSON.stringify(items));
}

export async function getPublishedOffers(): Promise<IOffer[]> {
  const db = await connectToDatabase();
  if (!db) {
    return SEED_OFFERS.filter((o) => o.status === "published");
  }

  const count = await OfferModel.countDocuments();
  if (count === 0) {
    await OfferModel.insertMany(SEED_OFFERS);
  }

  const offers = await OfferModel.find({ status: "published" }).lean<IOffer[]>();
  return JSON.parse(JSON.stringify(offers));
}
