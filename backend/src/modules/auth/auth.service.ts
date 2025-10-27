import prisma from '../../lib/prisma';

export const authService = {
    async login(email: string, password: string) {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        return user;
    },

    async register(userData: any) {
        return await prisma.user.create({
            data: userData
        });
    }
};
