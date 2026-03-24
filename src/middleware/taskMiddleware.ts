// src/middleware/authMiddleware.ts

import { Request, Response, NextFunction } from 'express';
import db = require("../db");

export const checkTaskOwner = (req: Request, res: Response, next: NextFunction) => {

    const taskId = Number(req.params.id)

  if (isNaN(taskId)) {
    return res.status(403).json({ error: 'Task with this ID does not exists' });
  }


  try{
    
    const task = await db.prisma.task.findUnique({
    where:{id: taskId},
    select: {
        userId : true
    }
    })

    if(!task){
        return res.status(401).json({ error: 'Task with this id does not exists' });
    }

    //we have req.user from auhentication middleware
    if(task.userId !== req.user.id){
        return res.status(401).json({ error: 'You are not the owner of his task' });
    }
    
    next();
  }catch(err){
    return res.status(500).json({errrr: 'Critical error '})
  }


  
};

