import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/database";
import { errorHandler } from "./middleware/errorHandler";

import categoryRoutes from "./routes/category.routes";
import subcategoryRoutes from "./routes/subcategory.routes";
import itemRoutes from "./routes/item.routes";

dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// db conenct
connectDB();

// Routes
app.get("/", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Menu Management API",
    version: "1.0.0",
    endpoints: {
      categories: "/api/categories",
      subcategories: "/api/subcategories",
      items: "/api/items",
    },
  });
});
app.get("/health", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Hello world",
  });
});

app.use("/api/categories", categoryRoutes);
app.use("/api/subcategories", subcategoryRoutes);
app.use("/api/items", itemRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || "development"}`);
});
