# nodeTAS (Task Assignment System)
A simple Node.js backend project for managing tasks, assigning tasks to team members, and tracking task progress and completion.

This project and API are based on a mock developer team in a mock software company, and any data included is not based on real people or projects.
## Endpoints
- "/" Homepage
- "/team" Get all members or add new member
	- Queries:
		- Key: "", Value: ""
- "/team/:id" View, edit or remove a team member
- "/tasks" Get all tasks or add new task
	- Queries: 
		- Key: "completed", Value: "true","false"
		- Key: "", Value: ""
- "/tasks/:id" View, edit or delete a task