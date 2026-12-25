const express = require('express')
const dotenv= require('dotenv').config()

const userRouter = require('./users')
const coursesRouter=require('./courses')

const app = express()
app.use(express.json())
app.use("/users",userRouter)
app.use("/courses",coursesRouter)

app.listen(process.env.PORT,(err)=>{
    console.log(`Server is Started at PORT ${process.env.PORT}`)
})

