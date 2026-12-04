// Name: Diana C. Esguerra
// Activity: N5 - HTTP Methods and REST API

const http = require("http");

let students = [
    { id: 1, name: "Diana Esguerra", course: "BSIT", year: 4 },
    { id: 2, name: "Jane Doe", course: "BSIT", year: 2 },
    { id: 3, name: "John Smith", course: "BSIT", year: 3 }
];

const server = http.createServer((req, res) => {
    const urlParts = req.url.split("/");
    const resource = urlParts[2];
    const id = parseInt(urlParts[3]);

    res.setHeader("Content-Type", "application/json");

    // GET all students
    if (req.method === "GET" && req.url === "/api/students") {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // GET student by ID
    else if (req.method === "GET" && resource === "students" && id) {
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }
    }

    // POST - Add a new student
    else if (req.method === "POST" && req.url === "/api/students") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const newStudent = JSON.parse(body);

            newStudent.id = students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 1;

            students.push(newStudent);

            res.writeHead(201);
            res.end(JSON.stringify({
                message: "Student added successfully",
                student: newStudent
            }));
        });
    }

    // PUT - Update an existing student
    else if (req.method === "PUT" && resource === "students" && id) {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            const student = students.find(s => s.id === id);

            if (!student) {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));
                return;
            }

            const updatedData = JSON.parse(body);

            student.name = updatedData.name || student.name;
            student.course = updatedData.course || student.course;
            student.year = updatedData.year || student.year;

            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Student updated successfully",
                student: student
            }));
        });
    }

    // DELETE - Remove a student
    else if (req.method === "DELETE" && resource === "students" && id) {
        const studentIndex = students.findIndex(s => s.id === id);

        if (studentIndex === -1) {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        } else {
            const deletedStudent = students.splice(studentIndex, 1);

            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Student deleted successfully",
                student: deletedStudent[0]
            }));
        }
    }

    // Route not found
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

const PORT = 8001;

server.listen(PORT, () => {
    console.log(`Student API is running at http://localhost:${PORT}`);
});
