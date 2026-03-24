// index.js
import express from "express";
import db = require("./db");
import authController = require("./controllers/auth.controller");
import bodyParser = require("body-parser");
import authMiddleware = require("./middleware/authMiddleware");
import roleMiddleware = require("./middleware/roleMiddleware");
import taskRoutes from './routes/taskRoutes';

import {validateBody} from "./middleware/registerValidate"
import {registerSchema} from "./schemas/authSchema"

const app = express();
const port = "3000";

app.use(express.json()); 

app.use('/tasks', taskRoutes);

// 2. Middleware za logging requestov (preprost primer)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  console.log('Headers:', req.headers);
  
  //Test komentar branch
  // Če obstaja telo (POST/PUT/...), ga izpišemo
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Body:', req.body);
  }
  
  console.log('---');
  
  next(); // ← OBVEZNO, da gre request naprej!
});

app.get("/", (req, res) => {
  res.send("Hello World!");
  console.log("Response sent");
});

app.get('/health', (req, res) => {
  res.send({status: "ok"})
})

app.get('/protected', authMiddleware.authenticateToken, async (req, res) => {
  // if((req as any).user.role === "ADMIN"){
    res.json({ message: 'To je zaščiten route', userData: await db.prisma.user.findMany({}) });
  // }else{
  //   res.json({ message: 'Nisi admin nema ništa'});
  // }
});

app.get('/allUsers', authMiddleware.authenticateToken, roleMiddleware.userRole("ADMIN"), async (req, res) => {

    try{
      const allUsers = await db.prisma.user.findMany({
        select: {
          id : true,
          email : true,
          name: true,
        }
      })
      res.json(allUsers)
    }catch(err){
      res.status(500).json({ error: 'Napaka pri pridobivanju uporabnikov' })
    }
});


//Register new user
app.post('/register',validateBody(registerSchema), authController.register);

//Login user
app.post('/login', authController.login);

app.get('/usersCount', async (req, res) => {
    const countUsers = await db.prisma.user.count({});
    console.log(countUsers)
    res.send({User_Count: countUsers})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

//Ostal sem pri FAZA 2 taks 4