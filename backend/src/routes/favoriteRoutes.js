import express from "express";
import { FavoriteController } from "../controllers/favoriteController.js";

const router = express.Router();

// GET favorites by user
router.get("/", FavoriteController.getByUser);

// POST toggle favorite
router.post("/toggle", FavoriteController.toggle);

export default router;