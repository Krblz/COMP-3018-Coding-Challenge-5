/**
 * Resource Properties Interface
 */
export interface Resources {
    id: number;
    title: string;
    type: string;
    url: string;
    description: string;
    createdAt: string;
}

/**
 * Resource List
 */
export const resourceList: Resources[] = [
    {
        "id": 1,
        "title": "Express.js Guide",
        "type": "documentation",
        "url": "https://expressjs.com/en/guide",
        "description": "Official Express.js documentation",
        "createdAt": "2026-03-19T14:32:17.845Z"
    },
    {
        "id": 2,
        "title": "TypeScript Basics",
        "type": "video",
        "url": "https://example.com/ts-basics",
        "description": "Introduction to TypeScript",
        "createdAt": "2026-03-19T14:32:17.845Z"
    },
    {
        "id": 3,
        "title": "REST API Design",
        "type": "article",
        "url": "https://example.com/rest-design",
        "description": "Best practices for REST API design",
        "createdAt": "2026-03-19T14:32:17.845Z"
    },
    {
        "id": 4,
        "title": "Jest Testing Tutorial",
        "type": "tutorial",
        "url": "https://example.com/jest-tutorial",
        "description": "Complete guide to testing with Jest",
        "createdAt": "2026-03-19T14:32:17.845Z"
    }
]


// export const getAllResourcesService = (): Resources[] => {
//     return resourceList;
// };

export const getResourceService = (id: number): Resources | null => {
    return resourceList.find(resource => resource.id === id) || null;
};

export const createResourceService = (
        title: string,
        type: string,
        url: string,
        description: string
    ): Resources => {
    let id = resourceList.length + 1;

    let createdAt = new Date().toISOString();

    const newResource: Resources = {
        id: id,
        title: title,
        type: type,        
        url: url,
        description: description,
        createdAt: createdAt
    }
    resourceList.push(newResource)
    return newResource;
};

// export const updateResourceService = (
//         id: number,
//         applicant: string,
//         amount?: number,
//         status?: string
//     ): Resources | undefined => {
//     let resource = resourceList.find(x => x.id === id);

//     if (!resource) {
//         return undefined;
//     }

//     if (applicant !== undefined) resource.applicant = applicant;
//     if (amount !== undefined) resource.amount = amount;
//     if (status !== undefined) resource.status = status;
    
//     return resource;
// };

// export const deleteResourceService = (id: number): boolean => {
//     let resourceToDelete = resourceList.findIndex(x => x.id === id);

//     if (resourceToDelete === -1) {
//         return false;
//     }

//     resourceList.splice(resourceToDelete, 1)
//     return true;
// }