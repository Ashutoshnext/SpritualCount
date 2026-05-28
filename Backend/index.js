import express from 'express'
import connection from './config/db.js';
import userRouter from './Routers/user.router.js';

import dotenv from 'dotenv'
dotenv.config()


const app=express();
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use('/user',userRouter)

app.listen(process.env.PORT,async()=>{
    try {
        await connection;
        console.log(`My server is Running http://localhost:${process.env.PORT} and connect with db`);
        
    } catch (error) {
        console.log(`Error Concting db${error}`)
        
    }
    
})