import mongoose, { Schema, type Model } from "mongoose";

export interface IOffer {
  title: string;
  slug: string;
  description: string;
  image?: string;
  startDate: string;
  endDate: string;
  applicableBranches: string[];
  terms?: string;
  status: "draft" | "published" | "expired";
}

const OfferSchema = new Schema<IOffer>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true },
    image: { type: String },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    applicableBranches: { type: [String], default: ["All Branches"] },
    terms: { type: String },
    status: {
      type: String,
      enum: ["draft", "published", "expired"],
      default: "published",
    },
  },
  { timestamps: true }
);

export const OfferModel: Model<IOffer> =
  mongoose.models.Offer || mongoose.model<IOffer>("Offer", OfferSchema);
