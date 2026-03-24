import type { Request, Response } from "express";
// eslint-disable-next-line @typescript-eslint/no-require-imports
import db = require("../db");
import { TaskService } from '../services/taskService';

//POST - create task
export const createTask = async (req: Request, res: Response) => {

  try {
    const task = await TaskService.createTask(req.user.id, req.body)
    return res.status(201).json({
      message: "Task created",
      task: task,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

//POST - shareTask
export const shareTask = async (req: Request, res: Response) => {
  
  const taskId = Number(req.params.id);
  const {email} = req.body

  try {
    const task = await TaskService.shareTask(email, taskId)
    return res.status(201).json({
      message: "Task created",
      task: task,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


//GET - get user tasks
export const getTask = async (req: Request, res: Response) => {

  try {

    const task = await TaskService.getTask(req.user.id,{
      search: req.query.search as string,
      status: req.query.status ? Number(req.query.status) : undefined,
      dueDate: req.query.dueDate as string,
    })

    if (Object.keys(task).length === 0) {
      return res.status(403).json({
        message: `User does not have any active tasks`,
      });
    }

    return res.status(201).json({
      message: "My tasks",
      user: task,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

//GET - get task by ID
export const getTaskById = async (req: Request, res: Response) => {

  const taskId = Number(req.params.id);

  try {

    const task = await TaskService.getTaskById(taskId)

    return res.status(201).json({
      message: "My tasks",
      task: task,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

//GET - get user tasks
export const getSharedTask = async (req: Request, res: Response) => {

  try {

    const task = await TaskService.getSharedTask(req.user.id)

    return res.status(201).json({
      message: "My tasks",
      user: task,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};


//PUT - update task with ID
export const updateTaskById = async (req: Request, res: Response) => {
  const taskId = Number(req.params.id);
  try {
    const task = await TaskService.updateTask(taskId, req.body)

    return res.status(201).json({
      message: "Updated task",
      task: task,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};

//DELETE - delete task with ID
export const deleteTaskById = async (req: Request, res: Response) => {

  const taskId = Number(req.params.id);

  try {
    const task = await TaskService.deleteTask(taskId)

    return res.status(201).json({
      message: " Task deleted ",
      task: task,
    });

  } catch (error: any) {
    return res.status(500).json({
      message: error.message
    });
  }
};