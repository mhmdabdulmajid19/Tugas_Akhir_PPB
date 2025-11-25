import { useState, useEffect, useCallback } from "react";
import clothingService from "../services/clothingService";

/**
 * Custom hook for fetching clothing list
 * @param {Object} params - Query parameters
 * @returns {Object} Clothing data, loading state, and error
 */
export function useClothing(params = {}) {
  const [clothing, setClothing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);

  const fetchClothing = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await clothingService.getAll(params);

      if (response.success) {
        setClothing(response.data || []);
        setPagination(response.pagination || null);
      } else {
        setError(response.message || "Failed to fetch clothing");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching clothing");
      setClothing([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchClothing();
  }, [fetchClothing]);

  return {
    clothing,
    loading,
    error,
    pagination,
    refetch: fetchClothing,
  };
}

/**
 * Custom hook for fetching single clothing item
 * @param {string} id - Clothing ID
 * @returns {Object} Clothing details, loading state, and error
 */
export function useClothingDetail(id) {
  const [clothing, setClothing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchClothing = useCallback(async () => {
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await clothingService.getById(id);

      if (response.success) {
        setClothing(response.data);
      } else {
        setError(response.message || "Failed to fetch clothing");
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching clothing");
      setClothing(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchClothing();
  }, [fetchClothing]);

  return {
    clothing,
    loading,
    error,
    refetch: fetchClothing,
  };
}