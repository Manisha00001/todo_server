import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'

import connectdb from './db/db.js'
import route from './routes/routes.js'

dotenv.config()

const app= express();
const PORT=process.env.PORT || 5000

connectdb();

app.use(express.json())
app.use(cors());
//http://loclhost:5000/todo/login
app.use('/todo',route) //base url

app.listen(PORT,()=>{
    console.log(`Server is running in ${PORT}`);
})