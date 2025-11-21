import prisma from "../lib/prisma.js";

export const userService = {

    async getAllUsers() {
        return await prisma.user.findMany({
            orderBy: {
                id: 'asc'
            }
        });
    }

}