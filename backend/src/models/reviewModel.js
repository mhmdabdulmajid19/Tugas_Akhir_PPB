// backend/src/models/reviewModel.js
import { supabase } from '../config/supabaseClient.js';

export const ReviewModel = {
  /**
   * Get all reviews for a clothing item
   * @param {string} clothingId - Clothing ID
   * @returns {Promise<Array>} List of reviews
   */
  async getByClothing(clothingId) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('clothing_id', clothingId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get reviews by user
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<Array>} List of user reviews
   */
  async getByUser(userIdentifier) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          clothing:clothing_id (
            id,
            name,
            image_url,
            price
          )
        `)
        .eq('user_identifier', userIdentifier)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create new review
   * @param {Object} reviewData - Review data
   * @returns {Promise<Object>} Created review
   */
  async create(reviewData) {
    try {
      // Check if user already reviewed this item
      const { data: existing } = await supabase
        .from('reviews')
        .select('id')
        .eq('clothing_id', reviewData.clothing_id)
        .eq('user_identifier', reviewData.user_identifier)
        .single();

      if (existing) {
        throw new Error('Anda sudah memberikan ulasan untuk item ini');
      }

      // Insert new review
      const { data, error } = await supabase
        .from('reviews')
        .insert([reviewData])
        .select()
        .single();

      if (error) throw error;

      // Update clothing average rating
      await this.updateClothingRating(reviewData.clothing_id);

      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update review
   * @param {string} id - Review ID
   * @param {Object} updateData - Update data
   * @returns {Promise<Object>} Updated review
   */
  async update(id, updateData) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .update({
          ...updateData,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Update clothing average rating
      if (data) {
        await this.updateClothingRating(data.clothing_id);
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete review
   * @param {string} id - Review ID
   * @returns {Promise<void>}
   */
  async delete(id) {
    try {
      // Get review to find clothing_id before deleting
      const { data: review } = await supabase
        .from('reviews')
        .select('clothing_id')
        .eq('id', id)
        .single();

      // Delete review
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // Update clothing average rating
      if (review) {
        await this.updateClothingRating(review.clothing_id);
      }
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update clothing average rating and review count
   * @param {string} clothingId - Clothing ID
   * @returns {Promise<void>}
   */
  async updateClothingRating(clothingId) {
    try {
      // Get all reviews for this clothing
      const { data: reviews, error: reviewError } = await supabase
        .from('reviews')
        .select('rating')
        .eq('clothing_id', clothingId);

      if (reviewError) throw reviewError;

      let averageRating = 0;
      let reviewCount = 0;

      if (reviews && reviews.length > 0) {
        reviewCount = reviews.length;
        const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
        averageRating = totalRating / reviewCount;
      }

      // Update clothing record
      const { error: updateError } = await supabase
        .from('clothing')
        .update({
          average_rating: averageRating,
          review_count: reviewCount
        })
        .eq('id', clothingId);

      if (updateError) throw updateError;
    } catch (error) {
      console.error('Error updating clothing rating:', error);
      throw error;
    }
  },

  /**
   * Get review statistics for a clothing item
   * @param {string} clothingId - Clothing ID
   * @returns {Promise<Object>} Review statistics
   */
  async getStatistics(clothingId) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('rating')
        .eq('clothing_id', clothingId);

      if (error) throw error;

      if (!data || data.length === 0) {
        return {
          averageRating: 0,
          totalReviews: 0,
          ratingDistribution: {
            5: 0, 4: 0, 3: 0, 2: 0, 1: 0
          }
        };
      }

      // Calculate statistics
      const totalReviews = data.length;
      const totalRating = data.reduce((sum, review) => sum + review.rating, 0);
      const averageRating = totalRating / totalReviews;

      // Calculate distribution
      const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      data.forEach(review => {
        ratingDistribution[review.rating]++;
      });

      return {
        averageRating: parseFloat(averageRating.toFixed(2)),
        totalReviews,
        ratingDistribution
      };
    } catch (error) {
      throw error;
    }
  }
};