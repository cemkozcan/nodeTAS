const express = require("express");
const router = express.Router();
const { readJSONFile, writeJSONFile } = require("../utils/readwrite");
const path = require("path");
const TASKS_PATH = path.join(__dirname, "../../data/tasks.json");
const MEMBERS_PATH = path.join(__dirname, "../../data/members.json");

router.put("/assign", async (req, res) => {
  const { memberId, taskId } = req.body;

  const members = await readJSONFile(MEMBERS_PATH);
  const tasks = await readJSONFile(TASKS_PATH);

  const member = members.find((m) => m.id === parseInt(memberId));
  const task = tasks.list.find((t) => t.id === parseInt(taskId));

  if (!member) {
    return res.status(404).json({ message: "Member not found" });
  }

  if (!task){
    return res.status(404).json({ message: "Task not found" });
  }

  if (task.status === "done") {
    return res.status(400).json({ message: "Cannot assign a completed task" });
  } else if (member.tasksActive.includes(task.id)) {
    return res.status(400).json({ message: "Task ID " + taskId + " is already assigned to the member ID " + memberId });
  }
  // Assign the task to the member
  member.tasksActive.push(task.id);
  task.assignedTo.push(member.id);
  updateTaskStatus(task);

  await writeJSONFile(TASKS_PATH, tasks);
  await writeJSONFile(MEMBERS_PATH, members);

  res.status(200).json({ message: "Task assigned successfully", member });
});

router.put("/remove", async (req, res) => {
    const {memberId, taskId} = req.body;

    const members = await readJSONFile(MEMBERS_PATH);
    const tasks = await readJSONFile(TASKS_PATH);

    const member = members.find((m) => m.id === parseInt(memberId));
    const task = tasks.list.find((t) => t.id === parseInt(taskId));

    if (!member) {
    return res.status(404).json({ message: "Member not found" });
    }

    if (!task){
    return res.status(404).json({ message: "Task not found" });
    }

    if (task.status === "done") {
      return res.status(400).json({ message: "Cannot remove a completed task" });
    }else if (!member.tasksActive.includes(task.id)) {
      return res.status(400).json({ message: "Task ID " + taskId + " is not assigned to the member ID " + memberId });
    }

    // Remove the task from the member's active tasks
    member.tasksActive = member.tasksActive.filter((id) => id !== task.id);
    task.assignedTo = task.assignedTo.filter((id) => id !== member.id);
    updateTaskStatus(task);

    await writeJSONFile(MEMBERS_PATH, members);
    await writeJSONFile(TASKS_PATH, tasks);

    res.status(200).json({ message: "Task removed successfully", member });
  });

async function updateTaskStatus(task) {
  if (!task) {
    throw new Error("Task not found");
  }

  if (task.assignedTo.length === 0) {task.status = "awaiting-assignment";}
  else if (task.assignedTo.length > 0 && task.status === "awaiting-assignment") {task.status = "todo";}
  else if (task.assignedTo.length > 0 && task.status === "backlog") {task.status = "todo";}
  else {}
}

router.put("/complete/:id", async (req, res) => {
  const taskId = parseInt(req.params.id);

  const tasks = await readJSONFile(TASKS_PATH);
  const task = tasks.list.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  // Mark the task as completed
  task.status = "done";

  // Update the members who were assigned to this task
  const members = await readJSONFile(MEMBERS_PATH);
  task.assignedTo.forEach((memberId) => {
    const member = members.find((m) => m.id === memberId);
    if (member) {
      // Remove the task from active tasks and add to completed tasks
      member.tasksActive = member.tasksActive.filter((id) => id !== task.id);
      member.tasksCompleted.push(task.id);
    }
  });
  
  await writeJSONFile(MEMBERS_PATH, members);
  await writeJSONFile(TASKS_PATH, tasks);

  res.status(200).json({ message: "Task marked as completed", task });
});

  router.put("/backlog/:id", async (req, res) => {
    const taskId = parseInt(req.params.id);
  
    const tasks = await readJSONFile(TASKS_PATH);
    const task = tasks.list.find((t) => t.id === taskId);
  
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
  
    // Mark the task as backlogged
    task.status = "backlog";

    // Update the members who were assigned to this task
    const members = await readJSONFile(MEMBERS_PATH);
    task.assignedTo.forEach((memberId) => {
      const member = members.find((m) => m.id === memberId);
      if (member) {
        // Remove the task from active tasks and add to completed tasks
        member.tasksActive = member.tasksActive.filter((id) => id !== task.id);
        task.assignedTo = task.assignedTo.filter((id) => id !== member.id);
      }
    });

  await writeJSONFile(TASKS_PATH, tasks);
  await writeJSONFile(MEMBERS_PATH, members);

  res.status(200).json({ message: "Task marked as backlogged", task });
});

module.exports = router;