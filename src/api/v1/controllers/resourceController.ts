import { Request, Response, NextFunction } from "express";
import { 
    // getAllResourcesService, 
    getResourceService, 
    createResourceService, 
    // updateResourceService, 
    // deleteResourceService 
} from "../services/resourceServices";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// export const getAllResources = (req: Request, res: Response) => {
//     const resources = getAllResourcesService();
//     res.status(HTTP_STATUS.OK).json({ 
//         message: "Resource applications retrieved", 
//         count: resources.length,
//         data: resources 
//     });
// };

export const getResource = (req: Request, res: Response, next: NextFunction) => {
    const resource: number = Number(req.params.id);
    const result = getResourceService(resource);

    if (result === undefined) {
        res.status(HTTP_STATUS.NOT_FOUND).json({ error: `Resource not found` });
    }

    res.status(HTTP_STATUS.OK).json({ message: result });
};

export const createResource = (req: Request, res: Response) => {
    const { title, type, url, description } = req.body;

    if (!title) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: title" });
    }
    if (!type) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: type" });
    }
    if (!url) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: url" });
    }
    if (!description) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({ error: "Missing required: description" });
    }

    const result = createResourceService(title, type, url, description)
    res.status(HTTP_STATUS.CREATED).json({ message: "Resource application created", data: result });
};

// export const updateResource = (req: Request, res: Response) => {
//     const id = Number(req.params.id);
//     const { applicant, amount, status } = req.body;
//     const newAmount = amount !== undefined ? Number(amount) : undefined;

//     const result = updateResourceService(id, applicant, newAmount, status);

//     if (result === undefined) {
//         res.status(HTTP_STATUS.NOT_FOUND).json({ error: `Resource not found` });
//         return;
//     }

//     res.status(HTTP_STATUS.OK).json({ message: result });
// };

// export const deleteResource = (req: Request, res: Response, next: NextFunction) => {
//     const id = Number(req.params.id);

//     if (!isValidId(id)) {
//         return next(new ServiceError("Id must be numerical", "INVALID_ID", HTTP_STATUS.BAD_REQUEST));
//     }

//     const result = deleteResourceService(id);

//     if (result) {
//         res.status(HTTP_STATUS.OK).json({ success: true, message: "Resource deleted" });
//     } else {
//         next(new ServiceError("Resource application not found", "RESOURCE_NOT_FOUND", HTTP_STATUS.NOT_FOUND));
//     }
// };

// function isValidId(id: number): boolean {
//     if (Number.isNaN(id)) {
//         return false;
//     }
//     return true;
// }