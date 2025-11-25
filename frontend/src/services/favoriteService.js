import { apiClient } from "../config/api";

/**
 * Service for favorite-related API calls
 */
class FavoriteService {
  /**
   * Get all favorites for a user
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<Object>} User's favorites
   */
  async getFavorites(userIdentifier) {
    try {
      const response = await apiClient.get("/favorites", {
        params: { user_identifier: userIdentifier },
      });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Toggle favorite status
   * @param {Object} data - Favorite data
   * @param {string} data.clothing_id - Clothing ID
   * @param {string} data.user_identifier - User identifier
   * @returns {Promise<Object>} Toggle result
   */
  async toggleFavorite(data) {
    try {
      const response = await apiClient.post("/favorites/toggle", data);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new FavoriteService();