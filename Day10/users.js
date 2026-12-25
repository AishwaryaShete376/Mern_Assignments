const express = require('express')
const db =require('./db')
const {success,error}=require('./utils')
const router =express.Router()

router.get('/',async(req,res)=>{
    const sql = "Select * from users"
    const [rows] = await db.execute(sql)
    res.json(success(rows))

})

router.get('/:user_id',async(req,res)=>{
    const sql = "Select * from users where user_id=?"
    const [rows] = await db.execute(sql,[req.params.user_id])
    if(rows[0])
    {
        res.json(success(rows[0]))
    }
    else{
        res.json(error("User id not found"))
    }
})

module.exports=router