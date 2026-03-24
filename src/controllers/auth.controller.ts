import type { Request, Response } from "express";
import db = require("../db");
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';

const saltRounds = 10; // the higher the better but also slower

export const register = async (req: Request, res: Response) => {
  console.log(req.body);
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ error: "Manjkajoči podatki: name, email ali password" });
  }

  try {
    const existingUser = await db.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res
        .status(409)
        .json({
          error: "User with that email already exists! Email must be uniqe",
        });
    }

    // Hashaj geslo
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    //Insert/Create new user
    const newUser = await db.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    return res.status(201).json({
      message: "User uspešno registriran",
      user: { id: newUser.id, email: newUser.email, name: newUser.name },
    });
  } catch (err) {
    console.error('Napaka pri registraciji:', err);
    return res.status(500).json({
        message: "Napaka na strežniku",
    });
  }
};


export const login = async (req: Request, res: Response) => {

  const { email, password } = req.body;

  if ( !email || !password) {
    return res
      .status(400)
      .json({ error: "Manjkajoči podatki: email ali password" });
  }

  try {
    const user = await db.prisma.user.findUnique({ where: { email } });
    
    if (!user) {
      return res
        .status(401)
        .json({
          error: "Wrong email or password",
        });
    }

    // Hashaj geslo
    const passwordValidation = await bcrypt.compare(password, user.password)

    if(!passwordValidation){
      return res
        .status(401)
        .json({
          error: "Wrong email or password",
        });
    }

    // Create JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      process.env.JWT_SECRET as string, 
      { expiresIn: '5h' }
    );


    return res.status(201).json({
        token,
        message: "Login successfull",
    });

  } catch (err) {
    console.error('Error while login:', err);
    return res.status(500).json({
        message: "Server error",
    });
  }
};
