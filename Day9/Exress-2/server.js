const express = require("express")
const dotenv= require("dotenv")
dotenv.config()
const db = require("./db")

const app = express()
app.use(express.json())

// /users endpt -- route
app.get("/users",async(req,res)=>{
    const sql= "Select * from users"
    const [rows]=await db.execute(sql)
    res.json(rows)
})
// /users/user_id endpt -- route
app.get("/users/:user_id",async(req,rep)=>{
    const sql ="Select * from users where user_id =?" 
    const [rows]= await db.execute(sql,[req.params.user_id])
    if(rows[0])
    {
        rep.json(rows[0])
    }
    else{
        rep.json("User Id not Found !!!")
    }
})

//insert users

app.post("/users",async (req,res)=>{
      const { name,email,password,phone,designation,role,status}=req.body
    const sql = "Insert into users(name,email,password,phone,designation,role,status) values(?,?,?,?,?,?,?)"
    const [result]= await db.execute(sql,[name,email,password,phone,designation,role,status])
    if(result.affectedRows == 1)
    {
        res.json("user Saved")
    }
    else{
        res.json("user Are not Saved!!!")
    }
})
//========================================================================
// update


app.put("/users/:user_id",async(req,res)=>{
    const sql = "Update users set name=?,email=?,password=? Where user_id=?"
    const{name,email,password}=req.body
    const [result]= await db.execute(sql,[ name ,email,password,req.params.user_id])
    if(result.affectedRows ==1)
    {
        res.json("User Updated")
    }
    else{
        res.json("User is not updated")
    }

})

app.patch("/users/:user_id/changepassword/:newpassword",async(req,res)=>{
    const sql = "Update users set password=? where user_id=?"
    const [result]= await db.execute(sql,[req.params.newpassword,req.params.user_id])
    if(result.affectedRows == 1)
    {
        res.json("User Password Updated")
    }
    else{
        res.json("user password not updated")
    }
})



app.delete("/users/:user_id",async(req,res)=>{
    const sql = "Delete From users where user_id=?"

    const [result] = await db.execute(sql,[req.params.user_id])

    if(result.affectedRows == 1)
    {
        res.json("User Deleted")
    }
    else{
        res.json("User not Deleted")
    }
})



app.listen(process.env.PORT,(err)=>{
    if(!err)
    {
    console.log(`Server is Started at Port:${process.env.PORT}`)
    }
    else{
        console.log("Server is not Started !!",err)
    }
})