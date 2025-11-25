import { FavoriteModel } from "../models/favoriteModel.js";

export const FavoriteController = {
  /**
   * GET /api/favorites?user_identifier=xxx
   * Get all favorites by user
   */
  async getByUser(req, res) {
    try {
      const { user_identifier } = req.query;

      if (!user_identifier) {
        return res.status(400).json({
          success: false,
          message: "user_identifier is required",
        });
      }

      const data = await FavoriteModel.getByUser(user_identifier);

      res.json({
        success: true,
        data,
        count: data.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * POST /api/favorites/toggle
   * Toggle favorite (add or remove)
   */
  async toggle(req, res) {
    try {
      const { clothing_id, user_identifier } = req.body;

      if (!clothing_id || !user_identifier) {
        return res.status(400).json({
          success: false,
          message: "clothing_id and user_identifier are required",
        });
      }

      const result = await FavoriteModel.toggle(clothing_id, user_identifier);

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};