
# N5 - HTTP Methods and REST API

**Name:** Diana C. Esguerra  
**Section:** IV - BSIT - B  
**Activity:** N5 - HTTP Methods and REST API

## Project Description

This project demonstrates a simple REST API using Node.js and the built-in HTTP module. It manages student records using an array without a database.

## Sample Data

The API contains three initial student records with the following information:
- ID
- Name
- Course
- Year

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## How to Run

1. Open the terminal in the `n5-api` folder.
2. Run the following command:

   `node index.js`

3. The API will run at:

   `http://localhost:8001`

## Technologies Used

- Node.js
- Built-in HTTP Module
- JavaScript
- JSON
