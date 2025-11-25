import { ClothingModel } from "../models/clothingModel.js";

export const ClothingController = {
  /**
   * GET /api/clothing
   */
  async getAll(req, res) {
    try {
      const filters = {
        gender: req.query.gender,
        category_id: req.query.category_id,
        search: req.query.search,
        is_featured: req.query.is_featured,
        min_price: req.query.min_price,
        max_price: req.query.max_price,
        sort_by: req.query.sort_by,
        order: req.query.order,
        page: req.query.page,
        limit: req.query.limit,
      };

      const result = await ClothingModel.getAll(filters);

      res.json({
        success: true,
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * GET /api/clothing/:id
   */
  async getById(req, res) {
    try {
      const { id } = req.params;
      const data = await ClothingModel.getById(id);

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Clothing not found",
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
   * POST /api/clothing
   */
  async create(req, res) {
    try {
      const data = await ClothingModel.create(req.body);

      res.status(201).json({
        success: true,
        data,
        message: "Clothing created successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * PUT /api/clothing/:id
   */
  async update(req, res) {
    try {
      const { id } = req.params;
      const data = await ClothingModel.update(id, req.body);

      res.json({
        success: true,
        data,
        message: "Clothing updated successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  /**
   * DELETE /api/clothing/:id
   */
  async delete(req, res) {
    try {
      const { id } = req.params;
      await ClothingModel.delete(id);

      res.json({
        success: true,
        message: "Clothing deleted successfully",
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },
};