import { Router } from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryByIdOrName,
  updateCategory,
} from "../controllers/category.controller";

const router = Router();

router.post("/", createCategory);

router.get("/", getAllCategories);
router.get("/:identifier", getCategoryByIdOrName);

router.put("/:id", updateCategory);

export default router;
