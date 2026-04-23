const express = require("express");
const { sequelize, testConnection } = require("./config/database");

const app = express();
const PORT = 3000;

//middleWare for JSON
app.use(express.json());

const searchRoutes = require("./routes/search.js");
const favouritesRoutes = require("./routes/favorites.js");

// Mount routes under /api
app.use("/api/search", searchRoutes);
app.use("/api/favorites", favouritesRoutes);

//Root router
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Music Explorer API!",
    endpoints: {
      search: "GET /api/search?q=your+search+query",
      favorites: {
        getAll: "GET /api/favorites",
        getOne: "GET /api/favorites/:id",
        create: "POST /api/favorites",
        delete: "DELETE /api/favorites/:id",
      },
    },
  });
});

//Unknown route handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

//Connect DB & start server
const startServer = async () => {
  await testConnection();

  //const Favorite = require("./models/Favorite");

  await sequelize.sync({ alter: true });
  console.log("✅ Tables synced");

  //Server Status
  app.listen(PORT, () => {
    console.log(`\nMusic Explorer API`);
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
