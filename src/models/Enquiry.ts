import mongoose, { Schema, type Model } from "mongoose";

export interface IEnquiry {
  name: string;
  email?: string;
  phone: string;
  subject: string;
  branch?: string;
  message: string;
  type: "general" | "careers" | "franchise";
  consent: boolean;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    branch: { type: String, trim: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["general", "careers", "franchise"],
      default: "general",
    },
    consent: { type: Boolean, required: true, default: true },
  },
  { timestamps: true }
);

export const EnquiryModel: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);
