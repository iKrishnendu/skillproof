import mongoose, { Schema, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    profileId: {
      type: Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    techStack: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
    },
    docUrl: {
      type: String,
    },
    githubUrl: {
      type: String,
    },
    apiList: {
      type: String,
    },
    explanation: {
      type: String,
    },
    order: {
      type: Number,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Project =
  models.Project || mongoose.model("Project", ProjectSchema);

export default Project;
