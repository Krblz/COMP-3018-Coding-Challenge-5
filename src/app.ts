import express, { Express } from "express";
import resourceRoutes from "./api/v1/routes/resourceRoutes";

// Initialize Express application
const app: Express = express();

// Define a route
app.use("/api/v1", resourceRoutes);

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

export default app;