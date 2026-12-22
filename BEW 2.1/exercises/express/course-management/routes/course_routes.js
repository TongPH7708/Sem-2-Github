const express = require("express");

const course_controller = require("../controllers/courses_controllers");

const router = express.Router();

router.use(express.json());

router.get("/", course_controller.getAllCourses);
router.get("/:id", course_controller.getCourseById);

router.post("/", course_controller.createCourse);

router.put("/:id", course_controller.updateCourse);

router.delete("/:id", course_controller.deleteCourse);

module.exports = router;
