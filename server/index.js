import express from 'express'
import { connectdb } from './config/db.js';
import cors from 'cors'
import notesRoute from './Routes/notesRoute.js'
const app=express();
app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
connectdb();
app.get("/",(req,res)=>{
    res.send("hello server");
})

app.use('/notes/', notesRoute)

app.listen(4800,()=>{
    console.log(`server is running on http://localhost:4800`)
})