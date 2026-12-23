import mongoose, { Schema, type Model } from "mongoose";

export interface IOpeningHours {
  day: string;
  hours: string;
}

export interface IBranch {
  name: string;
  slug: string;
  status: "active" | "temporarily_closed" | "permanently_closed";
  shortDescription: string;
  fullDescription: string;
  addressLine1: string;
  addressLine2?: string;
  area: string;
  city: string;
  district?: string;
  state: string;
  postalCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  phone: string;
  alternatePhone?: string;
  email?: string;
  whatsappNumber?: string;
  openingHours: IOpeningHours[];
  holidayHours?: string;
  mapUrl: string;
  mapEmbedUrl?: string;
  coverImage: string;
  galleryImages: string[];
  facilities: string[];
  seoTitle?: string;
  seoDescription?: string;
  displayOrder: number;
}

const OpeningHoursSchema = new Schema<IOpeningHours>(
  {
    day: { type: String, required: true },
    hours: { type: String, required: true },
  },
  { _id: false }
);

const BranchSchema = new Schema<IBranch>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    status: {
      type: String,
      enum: ["active", "temporarily_closed", "permanently_closed"],
      default: "active",
    },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    addressLine1: { type: String, required: true },
    addressLine2: { type: String },
    area: { type: String, required: true },
    city: { type: String, required: true },
    district: { type: String },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true, default: "India" },
    latitude: { type: Number },
    longitude: { type: Number },
    phone: { type: String, required: true },
    alternatePhone: { type: String },
    email: { type: String },
    whatsappNumber: { type: String },
    openingHours: { type: [OpeningHoursSchema], default: [] },
    holidayHours: { type: String },
    mapUrl: { type: String, required: true },
    mapEmbedUrl: { type: String },
    coverImage: { type: String, required: true },
    galleryImages: { type: [String], default: [] },
    facilities: { type: [String], default: [] },
    seoTitle: { type: String },
    seoDescription: { type: String },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const BranchModel: Model<IBranch> =
  mongoose.models.Branch || mongoose.model<IBranch>("Branch", BranchSchema);
