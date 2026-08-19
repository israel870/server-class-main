const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors')
const router = require('./routes/student.route');
require('dotenv').config();

const port = process.env.PORT;
const uri = process.env.MONGODB_URI;

app.set('view engine', 'ejs');
app.use(cors());



mongoose.connect(uri)
    .then(() => {
        console.log('We are in power, DB is a go');
    })
    .catch((err) => {
        console.log('DB failed to connect', err);
    })

app.use(express.json()); // middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true }));


app.use("/student", router)


// app.get('/', )

// app.get('/signup', )


// app.post('/poststudent', )

// app.get('/getstudents', );

// app.get('/getstudent/:id', );

// app.put('/updatestudent', );

// app.delete('/delete/:id', );

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// const obj = {
//     named: 'Kakuri',
//     aged: 876,
//     statused: true
// }

// const {aged, named, statused} = obj;
// const details = {aged,named,statused}
// console.log(details);
