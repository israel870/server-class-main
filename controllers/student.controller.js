const studentModel = require('../models/student.model');
const bcrypt = require('bcryptjs');

const getHomepage = (req, res) => {
    res.send('Hello World');
}


const getSignUpPage = (req, res) => {
    res.render('signup');
}

const postStudent = async (req, res) => {
    // const { firstName, lastName, email, password } = req.body;
    // const payload = { firstName, lastName, email, password };
    // console.log(req.body);
    // res.send(payload);
    // res.status(201).json({status: true, message: req.body})
    // res.send({status:201, message: payload})

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);
        req.body.password = hashedPassword;

        const newStudent = new studentModel(req.body);

        const savedStudent = await newStudent.save();
        console.log('Student saved successfully:', savedStudent);
        res.status(201).json({ status: true, message: 'Student saved successfully', data: savedStudent });
    }
    catch (err) {
        console.log('Error saving student:', err);
        res.status(400).json({ status: false, message: 'Error saving student', error: err });
    }
}

const getStudent = async (req, res) => {
    try {
        // console.log('Fetching all students');
        const allStudents = await studentModel.find();
        console.log('Students fetched successfully:', allStudents);
        res.status(200).json({ status: true, message: 'Students fetched successfully', allStudents: allStudents });
    }
    catch (err) {
        console.log('Error fetching students:', err);
        res.status(400).json({ status: false, message: 'Error fetching students', error: err });
    }
}

const getStudentsById = async (req, res) => {
    try {
        const student = await studentModel.findById(req.params.id);
        console.log('Student fetched successfully:', student);

        if (!student) {
            return res.status(400).json({ status: false, message: 'Student not found' });
        }

        res.status(200).json({ status: true, message: 'Student fetched successfully', data: student });
    }
    catch (err) {
        console.log('Error fetching student:', err);
        res.status(400).json({ status: false, message: 'Error fetching student', error: err });
    }
}

const updateStudent = async (req, res) => {
    try {
        const updatedData = await studentModel.findOneAndUpdate(
            {
                email: req.body.email
            },
            req.body
        );

        console.log('Data updated successfully:', updatedData);
        res.status(200).json({ status: true, message: 'Data updated successfully', updatedData })
    }
    catch (err) {
        console.log(err);
        res.status(400).json({ status: false, message: 'Error updating data', error: err });
    }
}

const deleteStudent = async (req, res) => {
    try {
        const deletedData = await studentModel.findByIdAndDelete(req.params.id)
        console.log('Data deleted successfully:', deletedData);
         res.status(200).json({ status: true, message: 'Data deleted successfully', deletedData })
    }
    catch (err) {
        console.log(err);
         res.status(400).json({ status: false, message: 'Error deleting data', error: err });
    }
}

module.exports = {
    getHomepage,
    getSignUpPage,
    postStudent,
    getStudent,
    getStudentsById,
    updateStudent,
    deleteStudent
}

