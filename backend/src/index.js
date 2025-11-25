import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// Import routes
import clothingRoutes from "./routes/clothingRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

// Import supabase client to test connection
import { supabase } from "./config/supabaseClient.js";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// ===================================
// MIDDLEWARE
// ===================================

// Enable CORS
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // Vite default port
    credentials: true,
  })
);

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ===================================
// ROUTES
// ===================================

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🎉 Clothing Catalog API is running!",
    version: "1.0.0",
    endpoints: {
      clothing: "/api/clothing",
      categories: "/api/categories",
      favorites: "/api/favorites",
      reviews: "/api/reviews",
    },
  });
});

// API Routes
app.use("/api/clothing", clothingRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/reviews", reviewRoutes);

// For nested review routes
app.use("/api/clothing", reviewRoutes);

// ===================================
// ERROR HANDLING
// ===================================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
    path: req.url,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ===================================
// START SERVER
// ===================================

app.listen(PORT, async () => {
  console.log("\n🚀 ================================");
  console.log(`📦 Server running on port ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("🗄️  Testing Supabase connection...");

  // Test Supabase connection
  try {
    const { data, error } = await supabase.from("categories").select("count");

    if (error) {
      console.log("❌ Supabase connection failed:", error.message);
    } else {
      console.log("✅ Supabase connected successfully!");
    }
  } catch (err) {
    console.log("❌ Supabase connection error:", err.message);
  }

  console.log("================================\n");
});

export default app;