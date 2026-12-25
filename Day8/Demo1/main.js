const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

console.log("HOST:", process.env.DB_HOST)
console.log("PORT:", process.env.DB_PORT)
console.log("USER:", process.env.DB_USER)
console.log("DATABASE:", process.env.DB_DATAAPP)

async function displayAllUsers() {
    try{
     /*const db=await mysql.createConnection({
        host:"localhost",
        port:3306,
        user:"root",
        password:"2006",
        database: "dkte_classwork_db"
     })*/

        const db = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
             user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATAAPP,
            allowPublicKeyRetrieval: true
})
     const [rows,cols]=await db.execute("Select * from books")
     console.log(rows)
     console.log(`-----------------------------------------`)
     
     await db.end()
    }
    catch(err)
    {
        console.log("Error",err.message)

    }
}

    console.log("App Start")
    displayAllUsers()
    console.log("End App")
    
