# Project Introduction

## Purpose and Scenario

nodeTAS (Task Assignment System) is a small REST API for managing a mock software development team's members and work. It supports a simple team-coordination scenario: create tasks, assign them to members, track their status and priority, and review or update the team's records. The project is intended as a learning-scale backend example; its mock company and data do not represent real people or projects.

## Main Capabilities

- List, add, view, update, and remove team members.
- List, add, view, update, and remove tasks.
- Search tasks by title or description and filter by status or priority.
- Assign tasks to members, remove assignments, and move tasks between workflow states such as active work, completion, and backlog.
- Record API request details in a local log file.

## Libraries and Runtime

- **Node.js** runs the server and provides built-in modules used for file access and path handling.
- **Express 5** defines the HTTP server, routes, JSON request parsing, and middleware pipeline.
- **dotenv** loads environment variables from a local `.env` file. The server uses `PORT` when set and otherwise listens on port `3000`.

The project uses CommonJS modules (`require`/`module.exports`) and does not use a database. Member, task, and request-log data are stored as JSON files under `./data`. Those runtime files are ignored by Git; see the README's Data Entry section and the tracked `data_example/` samples to initialize them after cloning.

## Source Layout

- `src/server.js` loads environment configuration and starts the HTTP listener.
- `src/app.js` configures Express, JSON parsing, request logging, route mounting, and error responses.
- `src/routes/team.js` implements member endpoints.
- `src/routes/tasks.js` implements task endpoints and list filters.
- `src/routes/assignments.js` handles task assignment, removal, completion, and backlog actions.
- `src/middleware/logger.js` records request method, URL, response status, and timestamp.
- `src/utils/readwrite.js` reads and writes JSON data files.

## API Entry Point

After installing dependencies and creating the local data files, start the server with `node src/server.js`. The default base URL is `http://localhost:3000`; the API is organized under `/api/team`, `/api/tasks`, and `/api/assignments`. See the README's Endpoints section for methods, request bodies, and query filters.
