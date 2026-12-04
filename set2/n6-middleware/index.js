
/*
 * Name: Joseph Ramos Molina Jr.
 * Section: IV-BSIT B
 * Activity: N6 - Middleware and API Testing
 * Date: December 4, 2026
 */

const http = require("http");

const PORT = 8000;

// Initial student records
const students = [
    { id: 1, name: "Juan Cruz", section: "IV-BSIT A" },
    { id: 2, name: "Maria Santos", section: "IV-BSIT B" },
    { id: 3, name: "Pedro Reyes", section: "IV-BSIT C" }
];

let nextId = 4;

// Middleware 1: Logs every incoming HTTP request
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString("en-PH", {
        timeZone: "Asia/Manila"
    });

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    return next();
}

// Middleware 2: Sets the JSON response header
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    return next();
}

// Sends a JSON response with the appropriate status code
function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data));
}

// Reads and parses the JSON request body
async function readBody(req) {
    let body = "";

    req.setEncoding("utf8");

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Validates student information
function isValidStudent(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.section === "string" &&
        data.section.trim() !== "";
}

// Handles API routes and CRUD operations
async function handleRequest(req, res) {
    const method = req.method;
    const url = req.url.split("?")[0];

    const isCollection = url === "/api/students";
    const match = url.match(/^\/api\/students\/(\d+)$/);

    // Handle unknown endpoints
    if (!isCollection && !match) {
        return sendJSON(res, 404, {
            message: "Endpoint not found"
        });
    }

    // GET: Retrieve all students
    if (method === "GET" && isCollection) {
        return sendJSON(res, 200, students);
    }

    // POST: Create a new student
    if (method === "POST" && isCollection) {
        let data;

        try {
            data = await readBody(req);
        } catch {
            return sendJSON(res, 400, {
                message: "Invalid JSON input"
            });
        }

        if (!isValidStudent(data)) {
            return sendJSON(res, 400, {
                message: "Name and section are required"
            });
        }

        const newStudent = {
            id: nextId++,
            name: data.name.trim(),
            section: data.section.trim()
        };

        students.push(newStudent);

        return sendJSON(res, 201, newStudent);
    }

    // Routes that require a student ID
    if (match) {
        const id = Number(match[1]);

        const index = students.findIndex(
            student => student.id === id
        );

        if (index === -1) {
            return sendJSON(res, 404, {
                message: "Student not found"
            });
        }

        // GET: Retrieve a specific student
        if (method === "GET") {
            return sendJSON(res, 200, students[index]);
        }

        // PUT: Update an existing student
        if (method === "PUT") {
            let data;

            try {
                data = await readBody(req);
            } catch {
                return sendJSON(res, 400, {
                    message: "Invalid JSON input"
                });
            }

            if (!isValidStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Name and section are required"
                });
            }

            students[index] = {
                id: id,
                name: data.name.trim(),
                section: data.section.trim()
            };

            return sendJSON(res, 200, students[index]);
        }

        // DELETE: Remove an existing student
        if (method === "DELETE") {
            const deletedStudent = students.splice(index, 1)[0];

            return sendJSON(res, 200, {
                message: "Student deleted successfully",
                student: deletedStudent
            });
        }
    }

    // Handle unsupported HTTP methods
    res.setHeader(
        "Allow",
        isCollection ? "GET, POST" : "GET, PUT, DELETE"
    );

    return sendJSON(res, 405, {
        message: "Method not allowed"
    });
}

// Create the HTTP server and execute the middleware chain
const server = http.createServer(async (req, res) => {
    try {
        await loggerMiddleware(req, res, () => {
            return jsonMiddleware(req, res, () => {
                return handleRequest(req, res);
            });
        });
    } catch (error) {
        console.error("Server error:", error.message);

        if (!res.headersSent) {
            return sendJSON(res, 500, {
                message: "Internal server error"
            });
        }

        res.end();
    }
});

// Start the server
server.listen(PORT, "127.0.0.1", () => {
    console.log("Programmer: Joseph Ramos Molina Jr.");
    console.log("Section: IV-BSIT B");
    console.log("Activity: N6 - Middleware and API Testing");
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`API: http://localhost:${PORT}/api/students`);
    console.log("Logger Middleware: Active");
    console.log("JSON Middleware: Active");
    console.log("--------------------------------------------");
});
