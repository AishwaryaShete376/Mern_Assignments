const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Hello Express JS")
})

app.get("/greet",(req,res)=>{
    res.send("Under the Greet Web page ")
})

app.get("/product",(req,res)=>{
    res.json({id:101,
        name:"Aishwatya",
        dept_name:"CSE"

})
})

app.post("/product",(req,res)=>{
    console.log("New Product is received !!",req.body)
    res.send("Product Saved!!!")
})

app.listen(process.env.PORT,(err)=>{
    if(! err)
    {
        console.log("Server is Started!!")
    }
    else{
        console.log("Server Error:",err)
    }
})