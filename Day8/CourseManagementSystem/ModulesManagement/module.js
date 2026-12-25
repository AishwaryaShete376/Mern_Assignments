
const mysql = require("mysql2/promise")
const dotenv = require("dotenv")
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

/*----------------------------------------------------------*/
// 1. Get All Modules

async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules"
        const [rows] = await db.execute(sql)

        return rows
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 2. Get Module By ID

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id=?"
        const [rows] = await db.execute(sql, [moduleId])

        return rows[0] || null
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 3. Get Modules By Course

async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id=?"
        const [rows] = await db.execute(sql, [courseId])

        return rows
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 4. Create Module

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
                     (course_id, module_name, description, planned_hours)
                     VALUES (?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            courseId,
            moduleName,
            description,
            plannedHours
        ])

        return result.insertId
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 5. Update Module

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules SET
                     module_name=?,
                     description=?,
                     planned_hours=?
                     WHERE module_id=?`

        const [result] = await db.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ])

        return result.affectedRows
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 6. Update Module Status

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status=? WHERE module_id=?"

        const [result] = await db.execute(sql, [
            status,
            moduleId
        ])

        return result.affectedRows
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// 7. Delete Module

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id=?"

        const [result] = await db.execute(sql, [moduleId])

        return result.affectedRows
    }
    catch(err) {
        console.log("Error:", err)
    }
}

/*----------------------------------------------------------*/
// Main Function

async function main() {
    try {

        // 1. Get All Modules
        const result1 = await getAllModules()
        console.log("All Modules:", result1)

        // 2. Get Module By ID
        // const result2 = await getModuleById(101)
        // console.log("Module By ID:", result2)

        // 3. Get Modules By Course
        // const result3 = await getModulesByCourse(1)
        // console.log("Modules By Course:", result3)

        // 4. Create Module
        // const result4 = await createModule(
        //     1,
        //     "Spring Boot",
        //     "Java backend framework",
        //     40
        // )
        // console.log("New Module ID:", result4)

        // 5. Update Module
        // const result5 = await updateModule(
        //     101,
        //     "Core Java Advanced",
        //     "Advanced Java fundamentals",
        //     35
        // )
        // console.log("Updated Rows:", result5)

        // 6. Update Module Status
        // const result6 = await updateModuleStatus(102, "Inactive")
        // console.log("Updated Status Rows:", result6)

        // 7. Delete Module
        // const result7 = await deleteModule(104)
        // console.log("Deleted Rows:", result7)

    }
    catch(err) {
        console.log("Main Error:", err)
    }
    finally {
        await db.end()
    }
}

main()
