import mongoose, { Schema, Document } from "mongoose";
import { TaxType } from "../types";

export interface ICategoryDocument extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  taxType?: TaxType;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    taxApplicability: {
      type: Boolean,
      required: true,
      default: false,
    },
    tax: {
      type: Number,
      min: 0,
      validate: {
        validator: function (this: ICategoryDocument, value: number) {
          return (
            !this.taxApplicability || (value !== null && value !== undefined)
          );
        },
        message: "Tax is required when tax applicability is true",
      },
    },
    taxType: {
      type: String,
      enum: Object.values(TaxType),
      validate: {
        validator: function (this: ICategoryDocument, value: string) {
          return (
            !this.taxApplicability || (value !== null && value !== undefined)
          );
        },
        message: "Tax type is required when tax applicability is true",
      },
    },
  },
  {
    timestamps: true,
  }
);

CategorySchema.index({ name: 1 });

export default mongoose.model<ICategoryDocument>("Category", CategorySchema);
