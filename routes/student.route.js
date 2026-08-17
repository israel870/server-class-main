const express = require('express');
const router = express.Router();
const {getHomepage, getSignUpPage, postStudent, getStudent, getStudentsById, updateStudent, deleteStudent} = require('../controllers/student.controller');


router.get("/", getHomepage);
router.get("/signup", getSignUpPage);
router.post("/poststudent", postStudent);
router.get("/getstudents", getStudent);
router.get("/getstudent/:id", getStudentsById);
router.put("/updatestudent", updateStudent);
router.delete("/delete/:id", deleteStudent);

module.exports = router;