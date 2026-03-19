import express, { Router } from "express";
import {
//     getAllResources,
    getResource,
    createResource,
//     updateResource,
//     deleteResource
} from "../controllers/resourceController";

const router: Router = express.Router();

// router.get("/resources", getAllResources);

/**
 * @openapi
 * /resources/{id}:
 *   get:
 *     summary: Retrieve a resource using a specific Id
 *     tags: [Resources]
 *     parameters:
 *       - name: limit
 *         in: query
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: A specific resource by Id
 *     responses:
 *       '200':
 *         description: Successfully retrieved resource
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/validations/Resource'
 *       '404':
 *         description: Resource not found
 */
router.get("/resources/:id", getResource);

/**
 * @openapi
 * /resources:
 *   post:
 *     summary: Create a new educational resource
 *     tags: [Resources]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - url
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 description: Title of the resource
 *                 example: "Express.js Guide"
 *                 minLength: 3
 *                 maxLength: 100
 *               type:
 *                 type: string
 *                 description: Type of resource
 *                 enum: [documentation, video, article, tutorial]
 *                 example: "documentation"
 *               url:
 *                 type: string
 *                 format: uri
 *                 description: URL to the resource
 *                 example: "https://expressjs.com/en/guide"
 *               description:
 *                 type: string
 *                 description: Detailed description of the resource
 *                 example: "Official Express.js documentation"
 *                 maxLength: 500
 *     responses:
 *       '201':
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   description: Unique identifier
 *                 title:
 *                   type: string
 *                 type:
 *                   type: string
 *                 url:
 *                   type: string
 *                 description:
 *                   type: string
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                   description: ISO timestamp of creation
 *       '400':
 *         description: Validation error - missing required fields or invalid data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Validation error: \"title\" is required"
 */
router.post("/resources", createResource);
// router.put("/resources/:id", updateResource);
// router.delete("/resources/:id", deleteResource);

export default router;