import { ReviewModel } from "../models/reviewModel.js";

export const ReviewController = {
  /**
   * GET /api/clothing/:clothing_id/reviews
   * Get all reviews for a clothing item
   */
  async getByClothing(req, res) {
    try {
      const { clothing_id } = req.params;
      const data = await ReviewModel.getByClothing(clothing_id);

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
   * POST /api/clothing/:clothing_id/reviews
   * Create a new review
   */
  async create(req, res) {
    try {
      const { clothing_id } = req.params;
      const { user_identifier, rating, comment } = req.body;

      // Validation
      if (!user_identifier || !rating) {
        return res.status(400).json({
          success: false,
          message: "user_identifier and rating are required",
        });
      }

      if (rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: "rating must be between 1 and 5",
        });
      }

      const reviewData = {
        clothing_id,
        user_identifier,
        rating: parseInt(rating),
        comment: comment || null,
      };

      const data = await ReviewModel.create(reviewData);

      res.status(201).json({
        success: true,
        data,
        message: "Review created successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * PUT /api/reviews/:id
   * Update a review
   */
  async update(req, res) {
    try {
      const { id } = req.params;
      const { rating, comment } = req.body;

      if (rating && (rating < 1 || rating > 5)) {
        return res.status(400).json({
          success: false,
          message: "rating must be between 1 and 5",
        });
      }

      const updateData = {};
      if (rating) updateData.rating = parseInt(rating);
      if (comment !== undefined) updateData.comment = comment;

      const data = await ReviewModel.update(id, updateData);

      res.json({
        success: true,
        data,
        message: "Review updated successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * DELETE /api/reviews/:id
   * Delete a review
   */
  async delete(req, res) {
    try {
      const { id } = req.params;
      await ReviewModel.delete(id);

      res.json({
        success: true,
        message: "Review deleted successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};