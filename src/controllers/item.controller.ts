import { Request, Response, NextFunction } from "express";
import Item from "../models/Item";
import Category from "../models/Category";
import SubCategory from "../models/SubCategory";

export const createItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId, subCategoryId } = req.body;

    if (subCategoryId) {
      const subCategory = await SubCategory.findById(subCategoryId);
      if (!subCategory) {
        return res.status(404).json({
          success: false,
          message: "Sub-category not found",
        });
      }
    } else if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }
    }

    const item = await Item.create(req.body);

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllItems = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const items = await Item.find()
      .populate("categoryId", "name")
      .populate("subCategoryId", "name");

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

export const getItemsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { categoryId } = req.params;

    const items = await Item.find({ categoryId })
      .populate("categoryId", "name")
      .populate("subCategoryId", "name");

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

export const getItemsBySubCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subCategoryId } = req.params;

    const items = await Item.find({ subCategoryId })
      .populate("categoryId", "name")
      .populate("subCategoryId", "name");

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

export const getItemByIdOrName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { identifier } = req.params;

    const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);

    const item = isValidObjectId
      ? await Item.findById(identifier)
          .populate("categoryId", "name")
          .populate("subCategoryId", "name")
      : await Item.findOne({ name: identifier })
          .populate("categoryId", "name")
          .populate("subCategoryId", "name");

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// Search items by name
export const searchItems = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Search query (name) is required",
      });
    }

    const items = await Item.find({
      name: { $regex: name as string, $options: "i" },
    })
      .populate("categoryId", "name")
      .populate("subCategoryId", "name");

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// Update item
export const updateItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    if (req.body.baseAmount !== undefined || req.body.discount !== undefined) {
      const item = await Item.findById(id);
      if (item) {
        const baseAmount = req.body.baseAmount ?? item.baseAmount;
        const discount = req.body.discount ?? item.discount;
        req.body.totalAmount = baseAmount - discount;
      }
    }

    const item = await Item.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("categoryId", "name")
      .populate("subCategoryId", "name");

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: item,
    });
  } catch (error) {
    next(error);
  }
};
