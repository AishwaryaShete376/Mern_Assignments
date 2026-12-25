
const express = require('express')
const db = require('./db')
const router = express.Router()
const { success, error } = require('./utils')

// Insert course
router.post("/", async (req, res) => {

    const sql = "INSERT INTO courses VALUES (?, ?, ?, ?, ?, ?, ?)"

    const {
        course_id,course_name,description,start_date, end_date,total_planned_hours,status} = req.body

    const [result] = await db.execute(sql, [ course_id,course_name,description,start_date,end_date,total_planned_hours,status])

    if (result.affectedRows === 1) {
        res.json(success(req.body))
    }
    else {
        res.json(error("Course not saved!"))
    }
})


router.put("/:course_id", async (req, res) => {
    const sql = `UPDATE courses SET course_name=?, description=?, start_date=?,end_date=?, total_planned_hours=?, status=? WHERE course_id=?`

    const {
        course_name,
        description,
        start_date,
        end_date,
        total_planned_hours,
        status
    } = req.body

    const [result] = await db.execute(sql, [
        course_name,
        description,
        start_date,
        end_date,
        total_planned_hours,
        status,
        req.params.course_id
    ])

    res.json(success({ count: result.affectedRows }))
})


router.patch("/:course_id/changestatus/:newstatus", async (req, res) => {

    const sql = "UPDATE courses SET status=? WHERE course_id=?"

    const [result] = await db.execute(sql, [
        req.params.newstatus,
        req.params.course_id
    ])

    res.json(success({ count: result.affectedRows }))
})

module.exports = router
