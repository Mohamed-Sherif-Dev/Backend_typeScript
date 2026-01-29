import { Schema, model } from "mongoose";

const CategorySchema = new Schema(
  {
    id:{
      type: String,
    },
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    image:{
      type: String,
      default: null
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);



export default model("Category", CategorySchema);