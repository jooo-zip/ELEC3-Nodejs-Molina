
# N6 - Middleware and API Testing

## Student Information

- **Name:** JOSEPH RAMOS MOLINA JR.
- **Section:** IV-BSIT B
- **Course:** ELEC 3 - Node.js

## Project Description

This activity extends the Student REST API developed in N5 by implementing custom middleware functions using the built-in Node.js http module.

The program uses logger middleware to record incoming HTTP requests and JSON middleware to automatically set the Content-Type response header.

The existing CRUD operations, input validation, and error handling from N5 are retained.

## Middleware Functions

### Logger Middleware

The logger middleware displays the following information in the terminal:

- Date and time of the request
- HTTP method
- Requested URL

It calls next() to continue to the JSON middleware.

### JSON Middleware

The JSON middleware automatically sets the Content-Type response header to application/json with UTF-8 encoding.

It calls next() to continue to the API route handler.

## Request-Response Flow

1. The client sends an HTTP request.
2. The logger middleware records the request information.
3. The JSON middleware sets the response header.
4. The route handler processes the requested operation.
5. The server returns the appropriate JSON response and HTTP status code.

## How to Run the Program

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Start the server:

   ```powershell
   node set2/n6-middleware/index.js
   ```

4. Open the request.http file using the REST Client extension in Visual Studio Code.
5. Execute the HTTP requests in order.
6. Observe the JSON responses and request logs in the terminal.

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/students | Retrieves all students. | 200 OK |
| GET | /api/students/:id | Retrieves a specific student. | 200 OK |
| POST | /api/students | Creates a new student. | 201 Created |
| PUT | /api/students/:id | Updates an existing student. | 200 OK |
| DELETE | /api/students/:id | Removes an existing student. | 200 OK |

## Files Used

- `index.js` - Contains the HTTP server, middleware functions, API endpoints, input validation, and error handling.
- `request.http` - Contains the HTTP requests used for API testing.
- `N6_answers.docx` - Contains the written explanation of middleware and the request-response flow.
- `screenshots/` - Contains screenshot evidence of the API tests and terminal logger output.

## Data Storage

Student records are stored temporarily in a JavaScript array. Restarting the server restores the original three student records.

For repeatable testing, restart the server and execute the requests in order. Use the student ID returned by the POST request for the PUT and DELETE operations.

## Testing

The API was tested using the REST Client extension in Visual Studio Code.

The five required API endpoints were tested to verify their functionality, HTTP status codes, and JSON response headers.

The terminal logger was also checked to verify that it records the date, time, HTTP method, and URL of incoming requests.

## Development Status

The custom middleware functions, CRUD operations, API testing, screenshot evidence, and written answers have been completed.
