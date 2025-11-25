import { useState, useEffect, useCallback } from "react";
import reviewService from "../services/reviewService";

/**
 * Custom hook for fetching reviews
 * @param {string} clothingId - Clothing ID
 * @returns {Object} Reviews data, loading state, and error
 */
export function useReviews(clothingId) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchReviews = useCallback(async () => {
    if (!clothingId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await reviewService.getReviews(clothingId);

      if (response.success) {
        setReviews(response.data || []);
      } else {
        setError(response.message || "Failed to fetch reviews");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching reviews");
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [clothingId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  return {
    reviews,
    loading,
    error,
    refetch: fetchReviews,
  };
}

/**
 * Custom hook for creating a review
 * @returns {Object} Create review function and loading state
 */
export function useCreateReview() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const createReview = async (clothingId, reviewData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const response = await reviewService.createReview(clothingId, reviewData);

      if (response.success) {
        setSuccess(true);
        return response;
      } else {
        setError(response.message || "Failed to create review");
        return null;
      }
    } catch (err) {
      setError(err.message || "An error occurred while creating review");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createReview,
    loading,
    error,
    success,
  };
}