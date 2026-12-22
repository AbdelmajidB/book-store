import express from 'express'
import bookRouter from './routes/book_routes.js';
import categoryRoutes from './routes/category_routes.js';
import loginRoutes from './routes/login_routes.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv'
import cors from 'cors'
 

dotenv.config()
//créer une app express
const app=express()
app.use(cors({
    origin:"http://localhost:5173"
}))
//middelware
app.use(express.json());

app.get("/",(req,resp)=>{
    resp.send("Bienvenue dans notre API");
});

app.use("/api/books",bookRouter);
app.use("/api/categories",categoryRoutes);
app.use("/",loginRoutes);

mongoose.connect(process.env.DB_URI)
.then(()=>{
    console.log(" DB connected");
})
//démarrer le serveur
app.listen(process.env.PORT,()=>{
    console.log("Server is running !!");
});