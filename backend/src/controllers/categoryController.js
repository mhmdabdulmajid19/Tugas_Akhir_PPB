import { supabase } from "../config/supabaseClient.js";

export const CategoryController = {
  /**
   * GET /api/categories
   * Get all categories
   */
  async getAll(req, res) {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;

      res.json({
        success: true,
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * GET /api/categories/:id
   * Get category by ID
   */
  async getById(req, res) {
    try {
      const { id } = req.params;

      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      res.json({
        success: true,
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * POST /api/categories
   * Create new category
   */
  async create(req, res) {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "name is required",
        });
      }

      const { data, error } = await supabase
        .from("categories")
        .insert([{ name, description }])
        .select()
        .single();

      if (error) throw error;

      res.status(201).json({
        success: true,
        data,
        message: "Category created successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * PUT /api/categories/:id
   * Update category
   */
  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description } = req.body;

      const updateData = {};
      if (name) updateData.name = name;
      if (description !== undefined) updateData.description = description;

      const { data, error } = await supabase
        .from("categories")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      res.json({
        success: true,
        data,
        message: "Category updated successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * DELETE /api/categories/:id
   * Delete category
   */
  async delete(req, res) {
    try {
      const { id } = req.params;

      const { error } = await supabase.from("categories").delete().eq("id", id);

      if (error) throw error;

      res.json({
        success: true,
        message: "Category deleted successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};