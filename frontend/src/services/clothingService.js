import { apiClient } from "../config/api";

/**
 * Service for clothing-related API calls
 */
class ClothingService {
  /**
   * Get all clothing with optional filters
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} Clothing list with pagination
   */
  async getAll(params = {}) {
    try {
      const response = await apiClient.get("/clothing", { params });
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get clothing by ID
   * @param {string} id - Clothing ID
   * @returns {Promise<Object>} Clothing details
   */
  async getById(id) {
    try {
      const response = await apiClient.get(`/clothing/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Create new clothing item
   * @param {Object} clothingData - Clothing data
   * @returns {Promise<Object>} Created clothing
   */
  async create(clothingData) {
    try {
      const response = await apiClient.post("/clothing", clothingData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update clothing item
   * @param {string} id - Clothing ID
   * @param {Object} clothingData - Updated data
   * @returns {Promise<Object>} Updated clothing
   */
  async update(id, clothingData) {
    try {
      const response = await apiClient.put(`/clothing/${id}`, clothingData);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete clothing item
   * @param {string} id - Clothing ID
   * @returns {Promise<Object>} Deletion result
   */
  async delete(id) {
    try {
      const response = await apiClient.delete(`/clothing/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

export default new ClothingService();