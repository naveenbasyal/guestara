import { Router } from "express";
import {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdOrName,
  updateSubCategory,
} from "../controllers/subcategory.controller";

const router = Router();

router.post("/", createSubCategory);

router.get("/", getAllSubCategories);
router.get("/category/:categoryId", getSubCategoriesByCategory);
router.get("/:identifier", getSubCategoryByIdOrName);

router.put("/:id", updateSubCategory);

export default router;
