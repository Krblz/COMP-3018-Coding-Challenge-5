import express, { Express } from "express";
import setupSwagger from "./config/swagger";
import dotenv from "dotenv";
import { apiHelmetConfig } from "./config/apiHelmetConfig";
import { getCorsOptions } from "./config/corsConfig";
import cors from "cors";

dotenv.config();

import resourceRoutes from "./api/v1/routes/resourceRoutes";

// Initialize Express application
const app: Express = express();

// Define a route
app.use(apiHelmetConfig);
app.use(cors(getCorsOptions())); 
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

setupSwagger(app);