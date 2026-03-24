import type { NextFunction } from "express";
import type { ZodSchema } from "zod";

import { Request, Response } from 'express';

export const validateBody = <T>(schema: ZodSchema<T>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Parse-a body in vrže error, če ni OK
      const validated = schema.parse(req.body);

      // Če je OK → shrani validirane podatke v req.body (lahko uporabiš tudi req.validated)
      req.body = validated;

      next();
    } catch (err: any) {
      // Zod error → vrni lepe napake
      if (err.errors) {
        return res.status(400).json({
          error: 'Neveljavni podatki',
          details: err.errors.map((e: any) => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        });
      }

      res.status(400).json({ error: 'Neveljavni podatki' });
    }
  };
};