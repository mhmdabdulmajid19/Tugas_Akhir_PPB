import { supabase } from "../config/supabaseClient.js";

export const ClothingModel = {
  /**
   * Get all clothing with filters
   */
  async getAll(filters = {}) {
    try {
      let query = supabase
        .from("clothing")
        .select(`
          *,
          categories (id, name)
        `);

      // Filter by gender
      if (filters.gender) {
        query = query.eq("gender", filters.gender);
      }

      // Filter by category
      if (filters.category_id) {
        query = query.eq("category_id", filters.category_id);
      }

      // Search by name
      if (filters.search) {
        query = query.ilike("name", `%${filters.search}%`);
      }

      // Filter by featured
      if (filters.is_featured !== undefined) {
        query = query.eq("is_featured", filters.is_featured);
      }

      // Filter by price range
      if (filters.min_price) {
        query = query.gte("price", filters.min_price);
      }
      if (filters.max_price) {
        query = query.lte("price", filters.max_price);
      }

      // Sorting
      const sortBy = filters.sort_by || "created_at";
      const order = filters.order || "desc";
      query = query.order(sortBy, { ascending: order === "asc" });

      // Pagination
      const page = parseInt(filters.page) || 1;
      const limit = parseInt(filters.limit) || 12;
      const offset = (page - 1) * limit;

      query = query.range(offset, offset + limit - 1);

      const { data, error, count } = await query;

      if (error) throw error;

      // Get total count for pagination
      const { count: totalCount } = await supabase
        .from("clothing")
        .select("*", { count: "exact", head: true });

      return {
        data,
        pagination: {
          page,
          limit,
          total: totalCount,
          total_pages: Math.ceil(totalCount / limit),
        },
      };
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get clothing by ID
   */
  async getById(id) {
    try {
      const { data, error } = await supabase
        .from("clothing")
        .select(`
          *,
          categories (id, name)
        `)
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create new clothing
   */
  async create(clothingData) {
    try {
      const { data, error } = await supabase
        .from("clothing")
        .insert([clothingData])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update clothing
   */
  async update(id, clothingData) {
    try {
      const { data, error } = await supabase
        .from("clothing")
        .update({
          ...clothingData,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete clothing
   */
  async delete(id) {
    try {
      const { error } = await supabase.from("clothing").delete().eq("id", id);

      if (error) throw error;
      return { message: "Clothing deleted successfully" };
    } catch (error) {
      throw error;
    }
  },
};