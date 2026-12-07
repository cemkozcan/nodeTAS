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
