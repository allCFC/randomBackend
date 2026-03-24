
import { prisma } from "../db";

export class TaskService {

    //Create task 
    static async createTask(userId: number, data: {
        title: string;
        description?: string;
        status?: number;
        dueDate?: string | Date;
    }) {

        if (!data.title) {
            throw new Error('Yo have to set title if you want to create new task');
        }

        return await prisma.task.create({
            data: {
                title: data.title,
                description: data.description || '',
                dueDate: data.dueDate ? data.dueDate : null,
                status: 0,
                user: {                // ← tukaj dodaj to
                    connect: {
                        id: userId             // ali katerikoli unique field, npr. email: "user@example.com"
                    }
                },
            }
        });
    }

    //Share task 
    static async shareTask(userEmail: string, taskId: number) {

        const findUser = await prisma.user.findUnique({
            where: { email: userEmail }
        });

        if (!findUser) {
            throw new Error('User does not exists');
        }

        await prisma.sharedTask.create({
            data: {
                task: {                // ← tukaj dodaj to
                    connect: {
                        id: taskId             // ali katerikoli unique field, npr. email: "user@example.com"
                    }
                },
                sharedWith: {                // ← tukaj dodaj to
                    connect: {
                        id: findUser.id             // ali katerikoli unique field, npr. email: "user@example.com"
                    }
                },
            }
        });

        return `Task shared with ${findUser.name}`

    }

    //Get all task of a user
    static async getTask(userId: number, query: {
        search?: string;
        status?: number;
        dueDate?: string;
    }) {

        const where: any = { userId }

        if(query.search){
            where.OR = [
                {title: {contains: query.search, mode: 'insensitive'}},
                {description: {contains: query.search, mode: 'insensitive'}}
            ]
        }

        if(query.status !== undefined){
            where.status = Number(query.status)
        }

        if(query.dueDate){
            where.dueDate = {}
            where.dueDate.gte = new Date(query.dueDate);
        }

        const task = await prisma.task.findMany({
            where
        });

        if (Object.keys(task).length === 0) {
            throw new Error(' This user does not have any tasks');
        }

        return task

    }

    //Get task by id
    static async getTaskById(taskId: number) {
        const task = await prisma.task.findUnique({
            where: { id: taskId }
        });

        if (!task) {
            throw new Error(`Task with ID ${taskId} does not exists`);
        }

        return task
    }

    //Get all task of a user
    static async getSharedTask(userID: number) {

        const shared = await prisma.sharedTask.findMany({
            where: { sharedWithUserId: userID },
            include: { task: true },           // ← assuming relation is named "task"
            // or select: { task: { select: { id: true, title: true, … } } }
        });

        return shared.map(s => s.task);

    }

    //Update task by id
    static async updateTask(taskId: number, data: {
        title?: string;
        description?: string;
        status?: number;
        dueDate?: string | Date;
    }) {
        console.log(taskId)
        const task = await prisma.task.update({
            where: { id: taskId },
            data: {
                title: data.title,
                description: data.description || '',
                dueDate: data.dueDate ? data.dueDate : null,
                status: data.status
            }
        });

        if (!task) {
            throw new Error(`Task with ID ${taskId} does not exists`);
        }

        return task
    }

    //Delete task by id
    static async deleteTask(taskId: number) {
        const task = await prisma.task.delete({
            where: { id: taskId }
        });

        if (!task) {
            throw new Error(`Task with ID ${taskId} does not exists`);
        }

        return task
    }

}