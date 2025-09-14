"use server";

import { client } from "@/lib/prisma";
import { onAuthenticatedUser } from "./user";
import { OutlineCard } from "@/lib/types";
import { JsonValue } from "@/generated/prisma/runtime/library";

export const getAllProjects = async () => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return { status: 403, error: "User not Authenitcated" };
    }
    const projects = await client.project.findMany({
      where: {
        userId: checkUser.user.id,
        isDeleted: false,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
    if (projects.length === 0) {
      return {
        status: 404,
        error: "No Projects Found",
      };
    }
    return {
      status: 200,
      data: projects,
    };
  } catch (error) {
    console.log("[ERROR_getAllProjects]", error);
    return {
      status: 500,
      error: "Internal Server error",
    };
  }
};

export const getRecentProjects = async () => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }
    const projects = await client.project.findMany({
      where: {
        userId: checkUser.user.id,
        isDeleted: false,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take: 5,
    });
    if (projects.length === 0) {
      return {
        status: 404,
        error: "No recent procjects available",
      };
    }

    return {
      status: 200,
      data: projects,
    };
  } catch (error) {
    console.log("[ERROR_getAllProjects]", error);

    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const recoverProject = async (projectId: string) => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }

    const existsProject = await client.project.findUnique({
      where: {
        id: projectId,
      },
      include: {
        User: {
          select: {
            clerkId: true,
          },
        },
      },
    });

    if (!existsProject) {
      return {
        status: 404,
        error: "Project not found",
      };
    }

    if (existsProject.User.clerkId !== checkUser.user.clerkId) {
      return {
        status: 403,
        error: "You can't update this project",
      };
    }

    const projectUpdated = await client.project.update({
      where: {
        id: projectId,
      },
      data: {
        isDeleted: false,
      },
    });
    if (!projectUpdated) {
      return {
        status: 400,
        error: "Failed to recover project",
      };
    }
    return { status: 200, data: projectUpdated };
  } catch (error) {
    console.log("[ERROR_recoverProject]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};
export const deleteProject = async (projectId: string) => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }

    const existsProject = await client.project.findUnique({
      where: {
        id: projectId,
      },
      include: {
        User: {
          select: {
            clerkId: true,
          },
        },
      },
    });

    if (!existsProject) {
      return {
        status: 404,
        error: "Project not found",
      };
    }

    if (existsProject.User.clerkId !== checkUser.user.clerkId) {
      return {
        status: 403,
        error: "You can't update this project",
      };
    }

    const projectUpdated = await client.project.update({
      where: {
        id: projectId,
      },
      data: {
        isDeleted: true,
      },
    });
    if (!projectUpdated) {
      return {
        status: 400,
        error: "Failed to delete project",
      };
    }
    return { status: 200, data: projectUpdated };
  } catch (error) {
    console.log("[ERROR_deleteProject]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const createProject = async (title: string, outlines: OutlineCard[]) => {
  try {
    if (!title || !outlines || outlines.length == 0) {
      return {
        status: 400,
        error: "Title and outlines are required.",
      };
    }
    const allOutlines = outlines.map((outline) => outline.title);

    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return { status: 403, error: "User not authenicated" };
    }

    const project = await client.project.create({
      data: {
        title,
        outlines: allOutlines,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: checkUser.user.id,
      },
    });

    if (!project) {
      return { status: 500, error: "Failed to create project" };
    }
    return {
      status: 200,
      data: project,
    };
  } catch (error) {
    console.log("[ERROR_createProject]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const getProjectById = async (projectId: string) => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }
    const project = await client.project.findFirst({
      where: {
        id: projectId,
      },
    });
    if (!project) {
      return { status: 404, error: "Project not found" };
    }
    return {
      status: 200,
      data: project,
    };
  } catch (error) {
    console.log("[ERROR_getProjectById]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};
export const updateSlides = async (projectId: string, slides: JsonValue) => {
  try {
    if (!projectId || !slides) {
      return {
        status: 400,
        error: "Not provide data",
      };
    }
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }
    const project = await client.project.findFirst({
      where: {
        id: projectId,
      },
    });
    if (!project) {
      return { status: 404, error: "Project not found" };
    }
    if (project.userId !== checkUser.user.id) {
      return {
        status: 403,
        error: "Unauthorized update project",
      };
    }

    const updateProject = await client.project.update({
      where: {
        id: projectId,
      },
      data: { slides: slides },
    });
    if (!updateProject) {
      return {
        status: 500,
        error: "Failed to update slidesd",
      };
    }
    return { status: 200, data: updateProject };
  } catch (error) {
    console.log("[ERROR_updateSlides]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const updateTheme = async (projectId: string, theme: string) => {
  try {
    if (!projectId || !theme) {
      return {
        status: 400,
        error: "Project ID and theme are required",
      };
    }

    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }
    const updatedProject = await client.project.update({
      where: {
        id: projectId,
        userId: checkUser.user.id,
      },
      data: {
        themeName: theme,
      },
    });
    if (!updatedProject) {
      return { status: 400, error: "Failed to update slides" };
    }
    return {
      status: 200,
      data: updatedProject,
    };
  } catch (error) {
    console.log("[ERROR_updateTheme]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const deleteAllProjects = async (projectIds: string[]) => {
  try {
    if (!Array.isArray(projectIds) || projectIds.length === 0) {
      return {
        status: 400,
        error: "No projects Ids provided.",
      };
    }
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
      };
    }
    const userId = checkUser.user.id;
    const projectsToDelele = await client.project.findMany({
      where: {
        id: {
          in: projectIds,
        },
        userId,
      },
    });
    if (projectsToDelele.length === 0) {
      return { status: 404, error: "Not projects found for the given ID." };
    }
    const deleteProjects = await client.project.deleteMany({
      where: {
        id: {
          in: projectsToDelele.map((pr) => pr.id),
        },
      },
    });
    return {
      status: 200,
      message: `${deleteProjects.count} projects successfully deleted.`,
    };
  } catch (error) {
    console.log("[ERROR_deleteAllProjects]", error);
    return {
      status: 500,
      error: "Internal server error",
    };
  }
};

export const getDeletedProjects = async () => {
  try {
    const checkUser = await onAuthenticatedUser();
    if (!checkUser.user) {
      return {
        status: 403,
        error: "User not authenticated",
        data: [],
      };
    }
    const projects = await client.project.findMany({
      where: {
        userId: checkUser.user.id,
        isDeleted: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
    if (projects.length == 0) {
      return { status: 404, error: "No deleted projects found", data: [] };
    }
    return { status: 200, data: projects };
  } catch (error) {
    console.log("[ERROR_deleteAllProjects]", error);
    return {
      status: 500,
      error: "Internal server error",
      data: [],
    };
  }
};
