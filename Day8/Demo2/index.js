const mysql= require('mysql2/promise')
const dotenv=require("dotenv")
dotenv.config()

const db= mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATAAPP,
    connectionLimit:10,
    waitForConnections:true
})
    async function getAllUsers() {
        
try{
    const [rows]= await db.execute("Select * from books")
    return rows
}
catch(err)
{
console.log("Error",err)
}
}


async function main() 
{
    
const user=await getAllUsers()
console.log(user)
}

main()