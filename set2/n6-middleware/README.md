# N6 - Middleware and API Testing

**Name:** Diana C. Esguerra  
**Section:** IV - BSIT - B  
**Activity:** N6 - Middleware and API Testing

## Description

This project is an extension of the N5 Student REST API. It uses custom middleware to log incoming HTTP requests and automatically set the Content-Type header to application/json.

## Middleware

1. **Logger Middleware** – Records the request method, URL, and date and time in the terminal.
2. **JSON Content-Type Middleware** – Automatically sets the response Content-Type to application/json.

Both middleware functions use `next()` to continue processing the request.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## How to Run

1. Open the project folder in the terminal.
2. Run `node index.js`.
3. Open or test the API at `http://localhost:8002`.

## Technologies Used

- Node.js
- Built-in HTTP module
- JavaScript
- Custom Middleware