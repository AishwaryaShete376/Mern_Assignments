const mysql = require("mysql2/promise")
const dotenv= require("dotenv")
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
async function getAllCourses()
{
    try{
         const [rows] = await db.execute(" Select * from courses")
         console.log(rows)
         

    }
    catch(err)
    {
        console.log("Error:",err)
    }
}
/*-------------------------------------------------------------------------- */
async function getCourseById( course_id) {
    const sql= "Select * from courses where course_id = ?"
    const [row]= await db.execute(sql,[ course_id])
    return row[0] || null
    try{

    }
    catch(err)
    {
        console.log("Error:",err)
    }
}
/*-------------------------------------------------------------------------- */
async function  createCourse(course_id,course_name, description, start_date,end_date, total_planned_hours,status) {

    const sql = "Insert into courses values(?,?,?,?,?,?,?)"
    const result= await db.execute(sql,[course_id,course_name, description, start_date,end_date, total_planned_hours,status])
    return result.affectedRows
}
async function  updateCourse(course_id,course_name, description, start_date,end_date, total_planned_hours,status)
{
    try{
    const sql = `Update courses Set course_name=?, 
                    description=?,
                     start_date=?,
                     end_date=?,
                      total_planned_hours=?,
                      status=? where course_id=? `
    const result = await db.execute(sql,[course_name, description, start_date,end_date, total_planned_hours,status,course_id])   
    return result.affectedRows
    }
    catch(err)
    {
        console.log("Error:",err)
    }
}

/*-------------------------------------------------------------------------- */
async function updateCourseStatus(courseId, status) {
    try {
        const sql = `UPDATE courses SET status=? WHERE course_id=?`

        const [result] = await db.execute(sql, [status, courseId])

        return result.affectedRows
    }
    catch(err) {
        console.log("Error:", err)
    }
}
/*-------------------------------------------------------------------------- */
async function deleteCourse(courseId) {
    try {
        const sql = `DELETE FROM courses WHERE course_id=?`

        const [result] = await db.execute(sql, [courseId])

        return result.affectedRows
    }
    catch(err) {
        console.log("Error:", err)
    }
}
/*-------------------------------------------------------------------------- */
async function getCoursesByStatus(status) {
    try {
        const sql = `SELECT * FROM courses WHERE status=?`

        const [rows] = await db.execute(sql, [status])

        return rows
    }
    catch(err) {
        console.log("Error:", err)
    }
}
/*-------------------------------------------------------------------------- */
async function main() {

    //const result1 = await getAllCourses()
    //console.log(result1)

    //const result2 =await getCourseById(1)
    //console.log(result2)

    //const result3= await createCourse(6,"CS","Computer Engg","2026-06-01","2026-09-07",9,"Active")
    //console.log(result3)
        //Civil Engg      | 2026-03-09 | 2026-01-01 |                   2 | Inactive
    //const result4 = await updateCourse(4,"CSE","Computer",'2026-03-08','2027-03-09',2,"Inactive",)
   // console.log(result4)

   //const result5 = await updateCourseStatus(2, "Active")
//console.log(result5)

//const result6 = await deleteCourse(4)
//console.log(result6)

const result7 = await getCoursesByStatus("Active")
console.log(result7)
}

/*-------------------------------------------------------------------------- */
main()