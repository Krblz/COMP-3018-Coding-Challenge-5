import express, { Router } from "express";
// import {
//     getAllResources,
//     getResource,
//     createResource,
//     updateResource,
//     deleteResource
// } from "../controllers/resourceController";

const router: Router = express.Router();

// router.get("/resources", getAllResources);
router.get("/resources/:id", getResource);
router.post("/resources", createResource);
// router.put("/resources/:id", updateResource);
// router.delete("/resources/:id", deleteResource);

export default router;