// backend/src/models/favoriteModel.js
import { supabase } from '../config/supabaseClient.js';

export const FavoriteModel = {
  /**
   * Get all favorites for a user
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<Array>} List of favorited clothing items
   */
  async getByUser(userIdentifier) {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          clothing:clothing_id (
            *,
            categories (id, name)
          )
        `)
        .eq('user_identifier', userIdentifier)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform data to return clothing objects
      return data.map(fav => ({
        ...fav.clothing,
        favorite_id: fav.id,
        favorited_at: fav.created_at
      }));
    } catch (error) {
      throw error;
    }
  },

  /**
   * Check if clothing is favorited by user
   * @param {string} clothingId - Clothing ID
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<boolean>} True if favorited
   */
  async isFavorited(clothingId, userIdentifier) {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('id')
        .eq('clothing_id', clothingId)
        .eq('user_identifier', userIdentifier)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      return !!data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Toggle favorite (add if not exists, remove if exists)
   * @param {string} clothingId - Clothing ID
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<Object>} Result with action and data
   */
  async toggle(clothingId, userIdentifier) {
    try {
      // Check if already favorited
      const { data: existing, error: checkError } = await supabase
        .from('favorites')
        .select('id')
        .eq('clothing_id', clothingId)
        .eq('user_identifier', userIdentifier)
        .single();

      if (checkError && checkError.code !== 'PGRST116') throw checkError;

      if (existing) {
        // Remove from favorites
        const { error: deleteError } = await supabase
          .from('favorites')
          .delete()
          .eq('id', existing.id);

        if (deleteError) throw deleteError;

        return {
          action: 'removed',
          message: 'Dihapus dari favorit',
          data: null
        };
      } else {
        // Add to favorites
        const { data: newFavorite, error: insertError } = await supabase
          .from('favorites')
          .insert([{
            clothing_id: clothingId,
            user_identifier: userIdentifier
          }])
          .select()
          .single();

        if (insertError) throw insertError;

        return {
          action: 'added',
          message: 'Ditambahkan ke favorit',
          data: newFavorite
        };
      }
    } catch (error) {
      throw error;
    }
  },

  /**
   * Add to favorites
   * @param {string} clothingId - Clothing ID
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<Object>} Created favorite
   */
  async add(clothingId, userIdentifier) {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .insert([{
          clothing_id: clothingId,
          user_identifier: userIdentifier
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Remove from favorites
   * @param {string} clothingId - Clothing ID
   * @param {string} userIdentifier - User identifier
   * @returns {Promise<void>}
   */
  async remove(clothingId, userIdentifier) {
    try {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('clothing_id', clothingId)
        .eq('user_identifier', userIdentifier);

      if (error) throw error;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get favorite count for a clothing item
   * @param {string} clothingId - Clothing ID
   * @returns {Promise<number>} Count of favorites
   */
  async getCount(clothingId) {
    try {
      const { count, error } = await supabase
        .from('favorites')
        .select('*', { count: 'exact', head: true })
        .eq('clothing_id', clothingId);

      if (error) throw error;
      return count || 0;
    } catch (error) {
      throw error;
    }
  }
};