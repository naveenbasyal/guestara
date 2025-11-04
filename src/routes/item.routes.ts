import { Router } from "express";
import {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdOrName,
  searchItems,
  updateItem,
} from "../controllers/item.controller";

const router = Router();

router.post("/", createItem);

router.get("/", getAllItems);
router.get("/search", searchItems);
router.get("/category/:categoryId", getItemsByCategory);
router.get("/subcategory/:subCategoryId", getItemsBySubCategory);
router.get("/:identifier", getItemByIdOrName);

router.put("/:id", updateItem);

export default router;
