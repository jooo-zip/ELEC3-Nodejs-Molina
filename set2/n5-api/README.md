
# N5 - REST-style API

## Student Information

- **Name:** JOSEPH RAMOS MOLINA JR.
- **Section:** IV-BSIT B
- **Course:** ELEC 3 - Node.js

## Project Description

This activity demonstrates a REST-style Student API using the built-in Node.js http module.

The API allows users to retrieve, create, update, and delete student records. It stores student information in a JavaScript array and returns responses in JSON format with appropriate HTTP status codes.

## How to Run the Program

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Start the API server:

   ```powershell
   node set2/n5-api/index.js
   ```

4. Open the REST Client extension in Visual Studio Code.
5. Open `request.http` and click Send Request above the desired HTTP request.

## Base URL

http://localhost:8000/api/students

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/students | Retrieves all student records. | 200 OK |
| GET | /api/students/:id | Retrieves a specific student by ID. | 200 OK |
| POST | /api/students | Creates a new student record. | 201 Created |
| PUT | /api/students/:id | Updates an existing student record. | 200 OK |
| DELETE | /api/students/:id | Deletes an existing student record. | 200 OK |

The `:id` represents the ID of the student being requested, updated, or deleted.

## Sample Request Body

The POST and PUT requests require the following JSON data:

```json
{
    "name": "Joseph Ramos Molina Jr.",
    "section": "IV-BSIT B"
}
```

The student ID is automatically assigned when a new student is created.

## HTTP Status Codes

- 200 OK - The request was successful.
- 201 Created - A new student was successfully created.
- 400 Bad Request - The JSON input or required student information is invalid.
- 404 Not Found - The student or requested endpoint does not exist.
- 405 Method Not Allowed - The HTTP method is not supported.

## Files Used

- `index.js` - Contains the HTTP server, student records, API endpoints, input validation, and error handling.
- `request.http` - Contains sample HTTP requests used for testing the API.
- `screenshots/` - Contains screenshot evidence of the API tests.

## Data Storage

The program uses a JavaScript array containing three initial student records. No database is required.

Changes made during API testing are stored temporarily in memory. Restarting the server restores the original student records.

## Testing

The API was tested using the REST Client extension in Visual Studio Code.

The five required API endpoints and the 400 and 404 error cases were tested.

For repeatable testing, restart the server and execute the requests in `request.http` in order. Use the ID returned by the POST request for the succeeding PUT and DELETE requests.

## Development Status

The Student REST API functionality and error handling have been tested, and the required documentation has been prepared.
