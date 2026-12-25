const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATAAPP,
            connectionLimit: 10,
            waitForConnections: true
})

/*-------------------------------------------------------------------------- */
async function getAllUsers() {
    try{

    const [row] =  await db.execute("Select * from users")
    console.log(row)
    }


catch(err)
{
    console.log(err)
}
}
 /*-------------------------------------------------------------------------- */

 async function getUserById(userId) {
    try{

        const sql = "Select * from users where user_id=?"
        const [rows]= await db.execute(sql,[user_id])
        return rows[0] || null  
        }
    catch(err ){
                console.log("Error",err)
            }
    
    }
    /*-------------------------------------------------------------------------- */
    async function getUserByEmail(email){
        try{
            const sql ="Select * from users where email=?"
            const [rows] = await db.execute(sql,[email])
            return rows[0] || null
        }
        catch(err)
        {
            console.log("Error",err)
        }

    }
    /*-------------------------------------------------------------------------- */
   async function  createUser(user_id,name, email, password, phone,designation, role,status)
   {
    try{
        const sql = "Insert into users values(?,?,?,?,?,?,?,?)"
        const [result]= await db.execute(sql,[user_id,name, email, password, phone,designation, role,status])
        console.log(result)
        console.log("Data Inserted Succesfully")


    }
    catch(err)
    {
        console.log("Error",err)

    }
   }
   /*-------------------------------------------------------------------------- */
   async function updateUser(user_id, name, phone, designation) {
    try {
        const sql = `UPDATE users 
                     SET name=?, phone=?, designation=? 
                     WHERE user_id=?`

        const [result] = await db.execute(sql, [
            name,
            phone,
            designation,
            user_id
        ])

        return result.affectedRows
    }
    catch (err) {
        console.log("Error:", err)
    }
}
/*-------------------------------------------------------------------------- */
async function updateUserStatus(user_id, status)
{
    try{
        const sql = "Update users set status= ? where user_id=?"
        const[row]= await db.execute(sql,[status,user_id])
        return row.affectedRows

    }
    catch (err) {
        console.log("Error:", err)
    }
}
/*-------------------------------------------------------------------------- */

 async function deleteUser(user_id)
 {
    try{
        const sql = "Delete from users where user_id=?"
        const [row]= await db.execute(sql,[user_id])
        return row.affectedRows

    }
    catch (err) {
        console.log("Error:", err)
    }
 }
/*-------------------------------------------------------------------------- */
/*-------------------------------------------------------------------------- */

async function main()
{
    /*const user = getAllUsers()
    console.log(user)

    const user_id=1
    const id =await getUserById(user_id)

     if(user_id!=null)
     {
        console.log("User id Found",user)
     }
     else{
        console.log("Nit found ",user)
     }

        const value="rahul@gmail.com"
        const email = await getUserByEmail(value)
        if(value!=null)
        {
            console.log("User Email found ",value)
        }
        else{
            console.log("Not found ",value)
        }

            const insert= await createUser(5,"Aishwarya", "aish@gmail.com", "hash123", 1234567,"Java Trainer", "Staff","Active")
            console.log(insert)

            const update= await updateUser( 5,"Anisha", 1224456758, "Admin")
            console.log(update)
            console.log("Udpdatede Sucessfully")

            const update2= await updateUserStatus(1,"InActive")
            console.log(update2)*/

            const delete1 = await deleteUser(1)
            console.log(delete1)


}
/*-------------------------------------------------------------------------- */
/*-------------------------------------------------------------------------- */

main()