import mongoose, { Schema, type Model } from "mongoose";

export interface IMenuItem {
  name: string;
  category: string;
  description: string;
  price?: number;
  image?: string;
  dietaryTags: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  displayOrder: number;
}

const MenuItemSchema = new Schema<IMenuItem>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number },
    image: { type: String },
    dietaryTags: { type: [String], default: [] },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const MenuItemModel: Model<IMenuItem> =
  mongoose.models.MenuItem || mongoose.model<IMenuItem>("MenuItem", MenuItemSchema);
