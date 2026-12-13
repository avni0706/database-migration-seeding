# Student Database API

A backend REST API built using Node.js, Express.js, SQLite, and Knex.js.

This project demonstrates database migrations, database seeding, parameterized database queries, and API operations.

## Technologies Used

- Node.js
- Express.js
- SQLite
- Knex.js

## Features

- Retrieve all students using GET.
- Add new students using POST.
- Create database tables using migrations.
- Insert sample records using seed files.
- Use Knex query builder for safe, parameterized database operations.
- Rebuild the database using migrations and seeds.

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd database-migration-seeding
```

Install dependencies:

```bash
npm install
```

## Database Setup

Run migrations:

```bash
npx knex migrate:latest
```

Insert sample data:

```bash
npx knex seed:run
```

## Start the Server

```bash
node server.js
```

Server runs at:

http://localhost:3000

## API Endpoints

### GET /students

Retrieves all students.

### POST /students

Adds a new student.

Example JSON request:

```json
{
  "name": "Neha",
  "age": 22,
  "email": "neha@example.com"
}
```