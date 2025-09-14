"use server";

import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export const onAuthenticatedUser = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        status: 403,
      };
    }
    const userExits = await client.user.findUnique({
      where: {
        clerkId: user.id,
      },
      include: {
        PurchasedProjects: {
          select: {
            id: true,
          },
        },
      },
    });
    if (userExits) {
      return {
        status: 200,
        user: userExits,
      };
    }

    const newUser = await client.user.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: user.firstName + " " + user.lastName,
        profileImage: user.imageUrl,
      },
    });

    if (newUser) {
      return {
        status: 201,
        user: newUser,
      };
    }
    return { status: 400 };
  } catch (error) {
    console.log("[ERROR_onAuthenticatedUser]", error);
    return {
      status: 500,
    };
  }
};
