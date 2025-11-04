import mongoose, { Schema, Document } from "mongoose";

export interface IItemDocument extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  baseAmount: number;
  discount: number;
  totalAmount: number;
  categoryId?: mongoose.Types.ObjectId;
  subCategoryId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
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
    },
    baseAmount: {
      type: Number,
      required: [true, "Base amount is required"],
      min: 0,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },
    subCategoryId: {
      type: Schema.Types.ObjectId,
      ref: "SubCategory",
    },
  },
  {
    timestamps: true,
  }
);

ItemSchema.pre("validate", function (this: IItemDocument, next) {
  if (!this.categoryId && !this.subCategoryId) {
    next(new Error("Either categoryId or subCategoryId must be provided"));
  } else {
    next();
  }
});

ItemSchema.pre("save", function (this: IItemDocument, next) {
  this.totalAmount = this.baseAmount - this.discount;
  next();
});

ItemSchema.index({ name: "text" });
ItemSchema.index({ categoryId: 1 });
ItemSchema.index({ subCategoryId: 1 });

export default mongoose.model<IItemDocument>("Item", ItemSchema);
