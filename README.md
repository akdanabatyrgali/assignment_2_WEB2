# Assignment 2 - Web Application Architecture with Express

## Student Information

- Name: Akdana Batyrgali
- Group: SE-2534
- Last digit of Student ID: 0
- Variant: 0 - Tasks

## Installation

- npm install
- npm start
- npm run dev

Server: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks?status=todo | Filter tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Replace task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Architecture

The application uses MVC-style architecture.
Middleware processes incoming requests.
The router selects the appropriate controller.
Controllers call models to access and modify data.
Controllers return JSON responses.

## What Express Replaced

1. Manual HTTP server configuration.
2. Manual routing.
3. Manual JSON body parsing.
4. Manual response formatting.
5. Manual extraction of URL parameters.

## Data Storage

Data is stored in data/tasks.json.
File operations use async/await and fs/promises.

## Testing

The Postman collection contains 13 requests,
including CRUD, filtering and error cases.

## AI Usage

ChatGPT was used to explain the assignment,
assist with code development and testing.