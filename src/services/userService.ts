import prisma from "../lib/prisma.js";

export const userService = {

    async getAllUsers() {
        return await prisma.tb_user.findMany({
            orderBy: {
                id: 'asc'
            }
        });
    }

}