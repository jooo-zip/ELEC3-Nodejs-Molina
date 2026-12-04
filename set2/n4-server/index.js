
/*
 * Name: Joseph Ramos Molina Jr.
 * Section: IV-BSIT B
 * Activity: N4 - Basic HTTP Server
 * Date: December 4, 2026
 */

// Import the built-in HTTP module.
const http = require("http");

// Define the server port.
const PORT = 8000;

// Create the HTTP server.
const server = http.createServer((req, res) => {

    // Home page
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Welcome to My Node.js Website!</h1>
            <p>Name: Joseph Ramos Molina Jr.</p>
            <p>Section: IV-BSIT B</p>
            <p>Activity: N4 - Basic HTTP Server</p>
        `);
    }

    // About page
    else if (req.url === "/about") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>About Me</h1>
            <p>I am Joseph Ramos Molina Jr.</p>
            <p>I am a fourth-year Information Technology student.</p>
            <p>I am currently learning Node.js and backend development.</p>
        `);
    }

    // Contact page
    else if (req.url === "/contact") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Contact Me</h1>
            <p>Name: Joseph Ramos Molina Jr.</p>
            <p>Section: IV-BSIT B</p>
            <p>You may contact me through our official class communication channels.</p>
        `);
    }

    // Handle unknown URLs.
    else {
        res.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>404 - Page not found</h1>
            <p>The requested page does not exist.</p>
        `);
    }
});

// Start the server.
server.listen(PORT, "127.0.0.1", () => {
    console.log("Programmer: Joseph Ramos Molina Jr.");
    console.log("Section: IV-BSIT B");
    console.log("Activity: N4 - Basic HTTP Server");
    console.log(`Server is running at http://localhost:${PORT}`);
});
