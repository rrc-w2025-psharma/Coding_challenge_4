import { Project } from "../models/interfaces";

// Sample hardcoded data from challenge spec
let projects: Project[] = [
    {
        id: 1,
        name: "Website Redesign",
        status: "active",
        createdAt: "2025-01-10T10:00:00.000Z",
    },
    {
        id: 2,
        name: "Mobile App v2",
        status: "planning",
        createdAt: "2025-01-08T10:00:00.000Z",
    },
    {
        id: 3,
        name: "API Migration",
        status: "active",
        createdAt: "2025-01-05T10:00:00.000Z",
    },
    {
        id: 4,
        name: "Security Audit",
        status: "completed",
        createdAt: "2025-01-03T10:00:00.000Z",
    },
];

/**
 * Retrieves all projects
 * @returns Array of all projects
 */
export const getAllProjects = (): Project[] => {
    return projects;
};

/**
 * Retrieves a single project by ID
 * @param id - The project ID
 * @returns The project or undefined if not found
 */
export const getProjectById = (id: number): Project | undefined => {
    return projects.find((project) => project.id === id);
};

/**
 * Creates a new project
 * @param name - The project name
 * @param status - The project status
 * @returns The created project
 */
export const createProject = (name: string, status: string): Project => {
    const newProject: Project = {
        id: projects.length + 1,
        name,
        status,
        createdAt: new Date().toISOString(),
    };
    projects.push(newProject);
    return newProject;
};

/**
 * Updates an existing project
 * @param id - The project ID
 * @param data - The updated fields
 * @returns The updated project or undefined if not found
 */
export const updateProject = (
    id: number,
    data: Partial<Pick<Project, "name" | "status">>
): Project | undefined => {
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return undefined;

    projects[index] = { ...projects[index], ...data };
    return projects[index];
};

/**
 * Deletes a project
 * @param id - The project ID
 * @returns true if deleted, false if not found
 */
export const deleteProject = (id: number): boolean => {
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return false;

    projects.splice(index, 1);
    return true;
};
