import express from "express";
import { ReviewController } from "../controllers/reviewController.js";

const router = express.Router();

// GET reviews by clothing ID (nested route)
// This will be mounted at /api/clothing/:clothing_id/reviews
router.get("/:clothing_id/reviews", ReviewController.getByClothing);

// POST create review (nested route)
router.post("/:clothing_id/reviews", ReviewController.create);

// PUT update review
router.put("/:id", ReviewController.update);

// DELETE review
router.delete("/:id", ReviewController.delete);

export default router;