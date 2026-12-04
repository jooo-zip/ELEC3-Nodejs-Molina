# ELEC 3 - Node.js

## Student Information

- **Name:** JOSEPH RAMOS MOLINA JR.
- **Section:** IV-BSIT B
- **Course:** ELEC 3 - Node.js




## Project Description

This repository contains my individual Node.js programming activities for ELEC 3.

The activities cover different Node.js concepts, including project setup, npm package management, CommonJS modules, mathematical functions, command-line arguments, error handling, file management using built-in Node.js modules, HTTP servers, routing, HTTP requests and responses, status codes, response headers, REST-style APIs, CRUD operations, JSON data processing, input validation, custom middleware functions, request logging, and API testing.


## Set 1 - Node.js Fundamentals
- [N1: Project Setup and Package Management](set1/n1-setup/) - A Node.js project that demonstrates npm initialization, package configuration, regular and development dependencies, and executing a JavaScript program using npm start.

- [N2: Modular Calculator](set1/n2-calculator/) - A command-line calculator that uses separate JavaScript modules to perform addition, subtraction, multiplication, division, and average calculations. It also handles division by zero, unknown operations, and invalid inputs.

- [N3: File Manager with fs and path](set1/n3-file-manager/) - A command-line file manager that uses the built-in fs and path modules to create, read, update, delete, and list text files. It also displays file information and handles missing files.




## Set 2 - Advanced Node.js

- [N4: Basic HTTP Server](set2/n4-server/) - A basic web server that uses the built-in Node.js http module to display Home, About, and Contact pages. It also handles unknown URLs and returns appropriate HTTP status codes and response headers.

- [N5: REST-style API](set2/n5-api/) - A Student REST API that uses HTTP methods to retrieve, create, update, and delete student records stored in a JavaScript array. It returns JSON responses with appropriate HTTP status codes and handles invalid inputs and missing student records.

- [N6: Middleware and API Testing](set2/n6-middleware/) - An extension of the Student REST API developed in N5 that implements custom logger and JSON middleware functions. It records incoming HTTP requests, automatically sets JSON response headers, and uses next() to continue the request-response flow.


## How to Run the Programs

### N1 - Project Setup and Package Management

1. Make sure Node.js and npm are installed.
2. Open a terminal in the repository's root folder.
3. Navigate to the N1 activity folder:

   ```powershell
   cd set1/n1-setup
   ```

4. Install the required packages:

   ```powershell
   npm install
   ```

5. Run the program:

   ```powershell
   npm start
   ```

The program displays my name and a welcome message in the terminal.

**Files used:**

- `index.js` - Contains the JavaScript program that displays my name.
- `package.json` - Contains the project information, npm scripts, and dependencies.
- `package-lock.json` - Records the resolved versions of the installed packages.
- `N1_answers.docx` - Contains my written answers about package.json and node_modules.

**Packages installed:**

- `picocolors` - A regular dependency used to display colored text in the terminal.
- `nodemon` - A development dependency used to automatically restart Node.js programs when files change.


### N2 - Modular Calculator

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Run the following commands depending on the mathematical operation.

**Addition**

```powershell
node set1/n2-calculator/index.js add 12 8
```

**Subtraction**

```powershell
node set1/n2-calculator/index.js subtract 12 8
```

**Multiplication**

```powershell
node set1/n2-calculator/index.js multiply 12 8
```

**Division**

```powershell
node set1/n2-calculator/index.js divide 12 4
```

**Average**

```powershell
node set1/n2-calculator/index.js average 10 20 30
```

The program receives the operation and numbers through command-line arguments and displays the calculation result.

**Files used:**

- `operations.js` - Contains the five mathematical functions: add, subtract, multiply, divide, and average.
- `formatter.js` - Formats calculation results into readable text.
- `index.js` - Receives command-line arguments, validates inputs, calls the mathematical functions, and displays the results.

The program uses CommonJS modules through `require()` and `module.exports`. It also uses the built-in Node.js `path` module.

**Error Handling**

The calculator provides clear messages when users enter invalid inputs or unsupported operations.

To test division by zero:

```powershell
node set1/n2-calculator/index.js divide 12 0
```

To test an unknown operation:

```powershell
node set1/n2-calculator/index.js power 12 8
```

The program also handles missing numbers and invalid numerical inputs.


### N3 - File Manager with fs and path

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Run the following commands depending on the file operation.

**Create a Text File**

```powershell
node set1/n3-file-manager/index.js create notes.txt "Hello"
```

**Read a Text File**

```powershell
node set1/n3-file-manager/index.js read notes.txt
```

**Update a Text File**

```powershell
node set1/n3-file-manager/index.js update notes.txt "Additional information"
```

**Delete a Text File**

```powershell
node set1/n3-file-manager/index.js delete notes.txt
```

**List All Text Files**

```powershell
node set1/n3-file-manager/index.js list
```

The program stores and manages text files inside the `files` folder.

**File used:**

- `index.js` - Contains the five file-management operations using the built-in fs and path modules.

**Required Text Files:**

- `history.txt` - Contains the third sample text.
- `notes.txt` - Contains the original text and appended information.
- `sample.txt` - Contains the second sample text.

The program uses `fs.writeFileSync()`, `fs.readFileSync()`, `fs.appendFileSync()`, `fs.unlinkSync()`, and `fs.readdirSync()` to manage files.

It also uses `path.join()`, `path.basename()`, and `path.extname()` to construct and display file information.

**Error Handling**

The program displays a clear message when the user tries to read or delete a file that does not exist.

Example:

```powershell
node set1/n3-file-manager/index.js read missing.txt
node set1/n3-file-manager/index.js delete missing.txt
```


### N4 - Basic HTTP Server

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Start the HTTP server:

   ```powershell
   node set2/n4-server/index.js
   ```

4. Open a web browser and visit the following URLs.

**Home Page**

http://localhost:8000/

**About Page**

http://localhost:8000/about

**Contact Page**

http://localhost:8000/contact

**Page Not Found**

http://localhost:8000/invalid

The program creates a local HTTP server that listens on port 8000 and displays different pages depending on the requested URL.

**File used:**

- `index.js` - Contains the HTTP server, URL routing, response content, HTTP status codes, and response headers.

The program uses the built-in Node.js `http` module and does not require additional npm packages.

It uses `http.createServer()` to create the server, `req.url` to identify the requested URL, `res.writeHead()` to set the HTTP status code and response headers, and `res.end()` to send the response.

**HTTP Status Codes**

- `200 OK` - Indicates that the requested page was successfully returned.
- `404 Not Found` - Indicates that the requested page does not exist.

All responses use the `text/html; charset=utf-8` Content-Type header.

**Error Handling**

When the user visits an unknown URL, the server returns a 404 status code and displays a Page not found message.

Example:

http://localhost:8000/invalid

**HTTP Status Verification**

Open a second terminal while the server is running and execute:

```powershell
curl.exe -i http://localhost:8000/
curl.exe -i http://localhost:8000/about
curl.exe -i http://localhost:8000/contact
curl.exe -i http://localhost:8000/invalid
```

The commands display the HTTP response headers, status codes, and response content.

To stop the server, press `Ctrl + C` in the terminal where the server is running.


### N5 - REST-style API

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Start the API server:

   ```powershell
   node set2/n5-api/index.js
   ```

4. Install the REST Client extension by Huachao Mao in Visual Studio Code if it is not already installed.
5. Open the `request.http` file inside the `n5-api` folder.
6. Click Send Request above the desired HTTP request.

**Base URL**

http://localhost:8000/api/students

**GET All Students**

```http
GET http://localhost:8000/api/students
```

**GET Single Student**

```http
GET http://localhost:8000/api/students/1
```

**POST Create Student**

```http
POST http://localhost:8000/api/students
Content-Type: application/json

{
    "name": "Joseph Ramos Molina Jr.",
    "section": "IV-BSIT B"
}
```

**PUT Update Student**

```http
PUT http://localhost:8000/api/students/4
Content-Type: application/json

{
    "name": "Joseph Ramos Molina Jr.",
    "section": "IV-BSIT A"
}
```

**DELETE Remove Student**

```http
DELETE http://localhost:8000/api/students/4
```

The program uses a JavaScript array to store three initial student records and performs CRUD operations through HTTP requests.

For repeatable testing, restart the server before executing the requests in order. Use the student ID returned by the POST request for the succeeding PUT and DELETE operations.

**Files used:**

- `index.js` - Contains the HTTP server, student records, API endpoints, JSON responses, input validation, and error handling.
- `request.http` - Contains HTTP requests used to test the API using the REST Client extension.
- `README.md` - Contains the API endpoint documentation and instructions.

The program uses the built-in Node.js `http` module and does not require additional npm packages.

It uses `JSON.stringify()` to convert JavaScript data into JSON responses and `JSON.parse()` to convert JSON request data into JavaScript objects.

The program also uses `push()`, `findIndex()`, and `splice()` to manage student records.

**HTTP Status Codes**

- `200 OK` - Indicates a successful retrieval, update, or deletion.
- `201 Created` - Indicates that a new student record was successfully created.
- `400 Bad Request` - Indicates invalid JSON or missing required student information.
- `404 Not Found` - Indicates that the student or requested endpoint does not exist.
- `405 Method Not Allowed` - Indicates an unsupported HTTP method.

**Error Handling**

The API displays clear error messages when users request nonexistent student records or provide invalid student information.

To test a nonexistent student:

```http
GET http://localhost:8000/api/students/999
```

To test invalid student data:

```http
POST http://localhost:8000/api/students
Content-Type: application/json

{
    "name": "Joseph Ramos Molina Jr."
}
```

The API stores its data temporarily in memory. Restarting the server restores the original three student records.

For additional information, see the [N5 API Endpoint Documentation](set2/n5-api/README.md).

To stop the server, press `Ctrl + C` in the terminal where the server is running.


### N6 - Middleware and API Testing

1. Make sure Node.js is installed.
2. Open a terminal in the repository's root folder.
3. Make sure the N4 and N5 servers are not running.
4. Start the N6 server:

   ```powershell
   node set2/n6-middleware/index.js
   ```

5. Open the `request.http` file inside the `n6-middleware` folder using the REST Client extension in Visual Studio Code.
6. Execute the HTTP requests in order.
7. Observe the JSON responses and the middleware logs displayed in the terminal.

**Base URL**

http://localhost:8000/api/students

**API Endpoints**

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/students | Retrieves all student records. | 200 OK |
| GET | /api/students/:id | Retrieves a specific student. | 200 OK |
| POST | /api/students | Creates a new student record. | 201 Created |
| PUT | /api/students/:id | Updates an existing student record. | 200 OK |
| DELETE | /api/students/:id | Removes an existing student record. | 200 OK |

**Logger Middleware**

The logger middleware records the date, time, HTTP method, and URL of every incoming request.

It uses the following function:

```javascript
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString("en-PH", {
        timeZone: "Asia/Manila"
    });

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    return next();
}
```

**JSON Middleware**

The JSON middleware automatically sets the Content-Type response header before the request proceeds to the API route handler.

```javascript
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    return next();
}
```

**Request-Response Flow**

1. The client sends an HTTP request.
2. The logger middleware records the request information.
3. The JSON middleware sets the response header.
4. The route handler performs the requested CRUD operation.
5. The server returns the appropriate JSON response and HTTP status code.

Both middleware functions call `next()` to continue processing the request.

**Files used:**

- `index.js` - Contains the HTTP server, middleware functions, API endpoints, input validation, and error handling.
- `request.http` - Contains sample HTTP requests used for API testing.
- `README.md` - Contains the N6 activity documentation.
- `N6_answers.docx` - Contains the written explanation of middleware and the request-response flow.

**Error Handling**

The program retains the input validation and error-handling functionality developed in N5.

It returns appropriate HTTP status codes for invalid input, nonexistent student records, unsupported HTTP methods, and unexpected server errors.

**API Testing**

The five required API endpoints were tested using the REST Client extension. The response status codes, JSON response headers, and terminal logger output were checked during testing.

Student records are stored temporarily in a JavaScript array. Restarting the server restores the original three student records.

For repeatable testing, restart the server and execute the requests in order. Use the student ID returned by the POST request for the succeeding PUT and DELETE requests.

For additional information, see the [N6 Middleware Documentation](set2/n6-middleware/README.md).

To stop the server, press `Ctrl + C` in the terminal where the server is running.


## Screenshots

### N1 - Project Setup and Package Management

**Node.js and npm Version Check**

[View N1 Version Check](set1/n1-setup/screenshots/N1_01_Version_Check.png)

**Completed package.json**

[View N1 Package JSON](set1/n1-setup/screenshots/N1_02_Package_JSON.png)

**Successful npm start Execution**

![N1 Successful npm start](set1/n1-setup/screenshots/N1_03_NPM_Start.png)


### N2 - Modular Calculator

**Addition**

![N2 Addition Result](set1/n2-calculator/screenshots/N2_01_Addition.png)

**Subtraction**

[N2 Subtraction Result](set1/n2-calculator/screenshots/N2_02_Subtraction.png)

**Multiplication**

[N2 Multiplication Result](set1/n2-calculator/screenshots/N2_03_Multiplication.png)

**Division**

[N2 Division Result](set1/n2-calculator/screenshots/N2_04_Division.png)

**Average**

[N2 Average Result](set1/n2-calculator/screenshots/N2_05_Average.png)

**Division by Zero**

[N2 Division by Zero Error](set1/n2-calculator/screenshots/N2_06_Division_By_Zero.png)

**Unknown Operation**

[N2 Unknown Operation Error](set1/n2-calculator/screenshots/N2_07_Unknown_Operation.png)


### N3 - File Manager with fs and path

**Create Text File**

![N3 Create File](set1/n3-file-manager/screenshots/N3_01_Create.png)

**Read Text File**

[N3 Read File](set1/n3-file-manager/screenshots/N3_02_Read.png)

**Update Text File**

[N3 Update File](set1/n3-file-manager/screenshots/N3_03_Update.png)

**Delete Text File**

[N3 Delete File](set1/n3-file-manager/screenshots/N3_04_Delete.png)

**List Text Files**

[N3 List Files](set1/n3-file-manager/screenshots/N3_05_List.png)

**File Not Found Error Handling**

[N3 File Not Found](set1/n3-file-manager/screenshots/N3_06_File_Not_Found.png)


### N4 - Basic HTTP Server

**Home Page**

![N4 Home Page](set2/n4-server/screenshots/N4_01_Home_Page.png)

**About Page**

[N4 About Page](set2/n4-server/screenshots/N4_02_About_Page.png)

**Contact Page**

[N4 Contact Page](set2/n4-server/screenshots/N4_03_Contact_Page.png)

**404 Page Not Found**

[N4 Page Not Found](set2/n4-server/screenshots/N4_04_Page_Not_Found.png)


### N6 - Middleware and API Testing

**GET All Students**

![N6 GET All Students](set2/n6-middleware/screenshots/N6_01_GET_All_Students.png)

**GET Single Student**

[N6 GET Single Student](set2/n6-middleware/screenshots/N6_02_GET_Single_Student.png)

**POST Create Student**

[N6 POST Create Student](set2/n6-middleware/screenshots/N6_03_POST_Create_Student.png)

**PUT Update Student**

[N6 PUT Update Student](set2/n6-middleware/screenshots/N6_04_PUT_Update_Student.png)

**DELETE Remove Student**

[N6 DELETE Remove Student](set2/n6-middleware/screenshots/N6_05_DELETE_Remove_Student.png)

**Middleware Logger Output**

[N6 Middleware Logger](set2/n6-middleware/screenshots/N6_06_Middleware_Logger.png)


## Written Answers

### N1 - Project Setup and Package Management

[N1 Written Answers](set1/n1-setup/N1_answers.docx)


### N6 - Middleware and API Testing

The written answer explains the purpose of middleware and where it executes in the request-response flow, using the custom logger middleware as an example.

[N6 Written Answers](set2/n6-middleware/N6_answers.docx)


### N5 - REST-style API

**GET All Students**

![N5 GET All Students](set2/n5-api/screenshots/N5_01_GET_All_Students.png)

**GET Single Student**

[N5 GET Single Student](set2/n5-api/screenshots/N5_02_GET_Single_Student.png)

**POST Create Student**

[N5 POST Create Student](set2/n5-api/screenshots/N5_03_POST_Create_Student.png)

**PUT Update Student**

[N5 PUT Update Student](set2/n5-api/screenshots/N5_04_PUT_Update_Student.png)

**DELETE Remove Student**

[N5 DELETE Remove Student](set2/n5-api/screenshots/N5_05_DELETE_Remove_Student.png)

**404 Student Not Found**

[N5 Student Not Found](set2/n5-api/screenshots/N5_06_Student_Not_Found.png)

**400 Invalid Student Data**

[N5 Invalid Student Data](set2/n5-api/screenshots/N5_07_Invalid_Student_Data.png)




## Development Status

- **N1:** Program tested successfully; files, screenshots, written answers, and documentation completed.
- **N2:** Calculator functionality and error handling tested successfully; screenshots and documentation completed.
- **N3:** All five file-management operations and error handling tested successfully; screenshots and documentation completed.
- **N4:** HTTP server, page routing, status codes, and response headers tested successfully; screenshots and documentation completed.
- **N5:** Student REST API, CRUD operations, and error handling tested; screenshots and endpoint documentation completed.
- **N6:** Custom logger and JSON middleware implemented; API testing, screenshot evidence, written answers, and documentation completed.

All six programming activities for Set 1 and Set 2 have been completed.

