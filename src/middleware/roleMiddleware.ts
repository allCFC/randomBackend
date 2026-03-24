// src/middleware/authMiddleware.ts
import { Request, Response, NextFunction } from 'express';

export const userRole = (...allowedRoles:String[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        console.log(req.user.role)
          if (!req.user) {
            return res.status(401).json({ error: 'User not logged in' });
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({ error: `User does not have permission for this route: Only ${ allowedRoles.join(', ')}`});
        }

        next();
    };

}

export const requireAdmin = userRole('ADMIN');