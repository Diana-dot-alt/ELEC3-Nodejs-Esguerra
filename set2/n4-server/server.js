// Name: Diana C. Esguerra
// Activity: N4 - Basic HTTP Server

const http = require("http");

const server = http.createServer((req, res) => {
    // Home page
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome to My Home Page!</h1><p>Name: Diana C. Esguerra</p><p>Section: IV - BSIT - B</p>");
    }

    // About page
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Me</h1><p>I am Diana C. Esguerra, a BSIT student who is learning web development and Node.js.</p>");
    }

    // Contact page
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Contact Page</h1><p>Thank you for visiting my website!</p>");
    }

    // Page not found
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
});

// Start the server on port 8000
server.listen(8000, () => {
    console.log("Server is running at http://localhost:8000");
});

