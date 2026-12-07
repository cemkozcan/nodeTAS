# nodeTAS (Task Assignment System)
A simple Node.js backend project for managing tasks, assigning tasks to team members, and tracking task progress and completion.

This project and API are based on a mock developer team in a mock software company, and any data included is not based on real people or projects.
## Installation

1. Install [Node.js](https://nodejs.org/) (which includes npm) if it is not already installed.
2. Clone this repository from GitHub, replacing `<repository-url>` with its URL:
	```sh
	git clone <repository-url>
	```
3. Change into the cloned project directory:
	```sh
	cd nodeTAS
	```
4. Install the project dependencies:
	```sh
	npm install
	```
5. Start the server:
	```sh
	node src/server.js
	```
6. Confirm it is running by opening [http://localhost:3000](http://localhost:3000) in a browser.

The server uses port `3000` by default. To use a different port, set the `PORT` environment variable before starting it (for example, `PORT=4000 node src/server.js`).
## Data Entry

Runtime files in `./data` are ignored by Git and are not included in a fresh clone. Tracked examples with one member, one task, and one log entry are in `data_example/`. From the project root, copy them into the required runtime locations:

```sh
mkdir -p data/logs
cp data_example/members.json data/members.json
cp data_example/tasks.json data/tasks.json
cp data_example/logs.json data/logs/logs.json
```

Use the same JSON structure when adding records. Keep task and member IDs consistent between the files, and use only the status and priority values listed in `tasks.json`. The API writes changes to `./data`; the example files remain unchanged.
## Endpoints

Base URL: `http://localhost:3000`. For requests with a JSON body, send the `Content-Type: application/json` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | Check that the API is running. |
| `GET` | `/api/team` | List all team members. |
| `POST` | `/api/team` | Add a member. Body: `{"id": 2, "name": "Jordan Lee", "email": "jordan@example.com"}`. IDs must be unique numbers. |
| `GET` | `/api/team/:id` | Get a member by ID. |
| `PUT` | `/api/team/:id` | Update a member's `name` and/or `email`. |
| `DELETE` | `/api/team/:id` | Delete a member by ID. |
| `GET` | `/api/tasks` | List tasks; optional filters are described below. |
| `POST` | `/api/tasks` | Add a task. Body: `{"title": "Review API", "description": "Check the endpoints", "priority": "high"}`. The API assigns the ID and defaults priority to `medium`. |
| `GET` | `/api/tasks/:id` | Get a task by ID. |
| `PUT` | `/api/tasks/:id` | Update a task's `title`, `description`, `status`, `priority`, and/or `assignedTo`. |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID. |
| `PUT` | `/api/assignments/assign` | Assign a task to a member. Body: `{"memberId": 1, "taskId": 1}`. |
| `PUT` | `/api/assignments/remove` | Remove a task from a member. Body: `{"memberId": 1, "taskId": 1}`. |
| `PUT` | `/api/assignments/complete/:id` | Mark a task as complete by task ID. |
| `PUT` | `/api/assignments/backlog/:id` | Move a task to backlog and remove its member assignments. |

### Task List Filters

Use these optional query parameters with `GET /api/tasks`. Filters can be combined.

| Parameter | Example | Behavior |
| --- | --- | --- |
| `search` | `?search=review` | Case-insensitive match in task titles and descriptions. |
| `status` | `?status=todo` | Match an exact status: `awaiting-assignment`, `todo`, `in_progress`, `done`, or `backlog`. |
| `priority` | `?priority=high` | Match an exact priority: `low`, `medium`, or `high`. |

For example, `GET http://localhost:3000/api/tasks?search=review&status=todo&priority=high` returns tasks matching all three filters. Use numeric IDs from the existing team and task data for `:id` paths and assignment requests.
