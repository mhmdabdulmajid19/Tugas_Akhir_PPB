import { apiClient } from "../config/api";

/**
 * Service for review-related API calls
 */
class ReviewService {
  /**
   * Get all reviews for a clothing item
   * @param {string} clothingId - Clothing ID
   * @returns {Promise<Object>} Reviews list
   */
  async getReviews(clothingId) {
    try {
      const response = await apiClient.get(`/clothing/${clothingId}/reviews`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Create a new review
   * @param {string} clothingId - Clothing ID
   * @param {Object} reviewData - Review data
   * @returns {Promise<Object>} Created review
   */
  async createReview(clothingId, reviewData) {
    try {
      const response = await apiClient.post(
        `/clothing/${clothingId}/reviews`,
        reviewData
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update a review
   * @param {string} reviewId - Review ID
   * @param {Object} reviewData - Updated data
   * @returns {Promise<Object>} Updated review
   */
  async updateReview(reviewId, reviewData) {
    try {
      const response = await apiClient.put(`/reviews/${reviewId}`, reviewData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete a review
   * @param {string} reviewId - Review ID
   * @returns {Promise<Object>} Deletion result
   */
  async deleteReview(reviewId) {
    try {
      const response = await apiClient.delete(`/reviews/${reviewId}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new ReviewService();