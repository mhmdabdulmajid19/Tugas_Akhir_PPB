import { useState, useEffect, useCallback } from "react";
import favoriteService from "../services/favoriteService";
import userService from "../services/userService";

/**
 * Custom hook for managing favorites
 * @returns {Object} Favorites data and operations
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userIdentifier = userService.getUserIdentifier();

  const fetchFavorites = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await favoriteService.getFavorites(userIdentifier);

      if (response.success) {
        setFavorites(response.data || []);
      } else {
        setError(response.message || "Failed to fetch favorites");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching favorites");
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  }, [userIdentifier]);

  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  return {
    favorites,
    loading,
    error,
    refetch: fetchFavorites,
  };
}

/**
 * Custom hook for toggling favorite status
 * @returns {Object} Toggle function and loading state
 */
export function useToggleFavorite() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const userIdentifier = userService.getUserIdentifier();

  const toggleFavorite = async (clothingId) => {
    try {
      setLoading(true);
      setError(null);

      const response = await favoriteService.toggleFavorite({
        clothing_id: clothingId,
        user_identifier: userIdentifier,
      });

      if (response.success) {
        return response;
      } else {
        setError(response.message || "Failed to toggle favorite");
        return null;
      }
    } catch (err) {
      setError(err.message || "An error occurred while toggling favorite");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    toggleFavorite,
    loading,
    error,
  };
}

/**
 * Custom hook to check if clothing is favorited
 * @param {string} clothingId - Clothing ID
 * @returns {Object} Favorite status and toggle function
 */
export function useIsFavorited(clothingId) {
  const { favorites, loading: fetchLoading, refetch } = useFavorites();
  const { toggleFavorite: toggle, loading: toggleLoading } = useToggleFavorite();

  const isFavorited = favorites.some((fav) => fav.id === clothingId);

  const toggleFavorite = async () => {
    const result = await toggle(clothingId);
    if (result) {
      await refetch();
    }
    return result;
  };

  return {
    isFavorited,
    loading: fetchLoading || toggleLoading,
    toggleFavorite,
  };
}