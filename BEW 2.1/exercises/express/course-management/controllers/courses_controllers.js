const Course = require("../models/Course");
const Instructor = require("../models/Instructor");

exports.createCourse = async (req, res) => {
    const newCourse = new Course(req.body);
    await newCourse.save();

    const instructorId = req.body.instructor;
    //Dis code is to update the instructor's coursesTaught
    //Step 1: To find out which courses are taught by the instructor
    //Step 2: Get the count of the number of courses
    //Step 3: Get the instructor by the given ID in req.body, or refer to the instructorId
    //Step 4: Update the coursesTaught of the instructor
    //Step 5: call.save() to update the instructor's details

    const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

    const instructor = await Instructor.findById(instructorId); // Find the instructor
    instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
    await instructor.save()
    res.json(newCourse);
};

exports.updateCourse = async (req, res) => {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);

    const { title, instructor: instructorId, startDate, endDate, subject, description, enrollmentCount } = req.body;

    if (title !== undefined) course.title = title;
    if (startDate !== undefined) course.startDate = startDate;
    if (endDate !== undefined) course.endDate = endDate;
    if (subject !== undefined) course.subject = subject;
    if (description !== undefined) course.description = description;
    if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount;
    if (instructorId !== undefined) course.instructor = instructorId;

    course.save();

    if (instructorId !== undefined) {
        updateInstructorCoursesTaught()
    }
    res.json(course)
};

const updateInstructorCoursesTaught = async() =>{
  //Step 1 - Get all instructors (You need their ids to pass into courses filter)
  const AllInstructors = await Instructor.find()
  //Step 2 - Use .map() to iterate through all the instructors
  AllInstructors.map(async (instructor) => {
    //Step 3 - Get the ID of each individual instructor on each iteration
    const instructorId = instructor._id
    //Step 4 - Get the courses taught by the instructors based on ID
    const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor
    //Step 5 - The same, get the number of course taught with .length
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

    //Step 6 - Update the instructors' details with findByIdandUpdate
    await Instructor.findByIdAndUpdate(instructorId, {coursesTaught: numberOfCourses})
  })
}

exports.getAllCourses = async (req, res) => {
    res.json(await Course.find().populate("instructor"));   
}

exports.getCourseById = async (req, res) => {
  res.json(await Course.findById(req.params.id).populate("instructor"));
};

exports.deleteCourse = async (req, res) =>{
  const CourseId = req.params.id;
  const deletedCourse = await Course.findByIdAndDelete(CourseId);
  const remainingCourses = await Course.find();
  const response = {
    message: "Course Deleted",
    deletedCourse: deletedCourse,
    newCourses: remainingCourses,
  };

  res.json(response);
}