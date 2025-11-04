import { Request, Response, NextFunction } from "express";
import SubCategory from "../models/SubCategory";
import Category from "../models/Category";

export const createSubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.body;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (req.body.taxApplicability === undefined) {
      req.body.taxApplicability = category.taxApplicability;
    }
    if (req.body.tax === undefined && category.taxApplicability) {
      req.body.tax = category.tax;
    }

    const subCategory = await SubCategory.create(req.body);

    res.status(201).json({
      success: true,
      message: "Sub-category created successfully",
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};

// Get all sub-categories
export const getAllSubCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const subCategories = await SubCategory.find().populate(
      "categoryId",
      "name"
    );

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubCategoriesByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;

    const subCategories = await SubCategory.find({ categoryId }).populate(
      "categoryId",
      "name"
    );

    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubCategoryByIdOrName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { identifier } = req.params;

    const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);

    const subCategory = isValidObjectId
      ? await SubCategory.findById(identifier).populate("categoryId", "name")
      : await SubCategory.findOne({ name: identifier }).populate(
          "categoryId",
          "name"
        );

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: "Sub-category not found",
      });
    }

    res.status(200).json({
      success: true,
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const subCategory = await SubCategory.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("categoryId", "name");

    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: "Sub-category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Sub-category updated successfully",
      data: subCategory,
    });
  } catch (error) {
    next(error);
  }
};
