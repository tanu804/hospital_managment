const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));


// CSS route
// app.get("/style.css", (req, res) => {
//     res.sendFile(path.join(__dirname, "style.css"));
// });

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/register", (req, res) => {
    const PatientData =
        `Name:${req.body.patientname}, Disease:${req.body.disease}, Admission Date:${req.body.admissionDate}\n\n`;

    fs.appendFileSync("patient_registry.txt", PatientData);

    res.send(`<h3>${req.body.patientname} has been saved.</h3>`);
});
app.get("/patients", (req, res) => {
    let patients = "";

    if (fs.existsSync("patient_registry.txt")) {
        patients = fs.readFileSync("patient_registry.txt", "utf8");
    }

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Registered Patients</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h2>Registered Patients</h2>

            <pre>${patients}</pre>

            <a href="/">⬅ Back to Registration Form</a>
        </div>
    </body>
    </html>
    `);
});
app.listen(3000, () => {
    console.log("Server is running on 3000");
});