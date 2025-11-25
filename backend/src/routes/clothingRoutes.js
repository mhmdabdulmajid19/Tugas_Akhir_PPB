import express from "express";
import { ClothingController } from "../controllers/clothingController.js";

const router = express.Router();

// GET all clothing with filters
router.get("/", ClothingController.getAll);

// GET clothing by ID
router.get("/:id", ClothingController.getById);

// POST create new clothing
router.post("/", ClothingController.create);

// PUT update clothing
router.put("/:id", ClothingController.update);

// DELETE clothing
router.delete("/:id", ClothingController.delete);

export default router;