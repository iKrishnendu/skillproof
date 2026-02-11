import mongoose, { Schema, Model, models } from "mongoose";

export interface IProfile {
  userId: mongoose.Types.ObjectId;
  name: string;
  username: string;
  email: string;
  headline?: string;
  location?: string;
  website?: string;
  isPublic: boolean;
  education?: {
    school: string;
    degree: string;
    period: string;
    details: string;
  }[];
  experience?: {
    company: string;
    role: string;
    period: string;
    details: string;
  }[];
  createdAt?: Date;
  updatedAt?: Date;
}

const ProfileSchema = new Schema<IProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    headline: { type: String, default: "" },
    location: { type: String, default: "" },
    website: { type: String, default: "" },
    isPublic: { type: Boolean, default: true },
    education: [
      {
        school: { type: String, default: "" },
        degree: { type: String, default: "" },
        period: { type: String, default: "" },
        details: { type: String, default: "" },
      },
    ],
    experience: [
      {
        company: { type: String, default: "" },
        role: { type: String, default: "" },
        period: { type: String, default: "" },
        details: { type: String, default: "" },
      },
    ],
  },
  { timestamps: true },
);

const Profile: Model<IProfile> =
  models.Profile || mongoose.model<IProfile>("Profile", ProfileSchema);

export default Profile;
