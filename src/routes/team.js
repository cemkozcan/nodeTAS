const express = require('express');
const router = express.Router();
const { readJSONFile, writeJSONFile } = require('../utils/readwrite');
const path = require('path');
const FILE_PATH = path.join(__dirname, '../../data/members.json');

router.get('/', async (req, res) => {
  const members = await readJSONFile(FILE_PATH);
    res.json({total: members.length, members});
});

router.post('/', async (req, res) => {
  const members = await readJSONFile(FILE_PATH);
  const newMember = {
    id: req.body.id,
    name: req.body.name,
    email: req.body.email,
    tasksActive: [],
    tasksCompleted: [],
  };
  members.push(newMember);
    await writeJSONFile(FILE_PATH, members);
  res.status(201).json(newMember);
});

router.get('/:id', async (req, res) => {
  const members = await readJSONFile(FILE_PATH);
  const member = members.find(m => m.id === parseInt(req.params.id));
  if (!member) {
    return res.status(404).json({ message: 'Member not found' });
  }
  res.json(member);
});

router.put('/:id', async (req, res) => {
  const members = await readJSONFile(FILE_PATH);
  const member = members.find(m => m.id === parseInt(req.params.id));
  if (!member) {
    return res.status(404).json({ message: 'Member not found' });
  }
  member.name = req.body.name || member.name;
  member.email = req.body.email || member.email;
  member.tasksActive =  member.tasksActive;
  member.tasksCompleted =  member.tasksCompleted;
    await writeJSONFile(FILE_PATH, members);
  res.json(member);
});

router.delete('/:id', async (req, res) => {
  const members = await readJSONFile(FILE_PATH);
  const memberIndex = members.findIndex(m => m.id === parseInt(req.params.id));
  if (memberIndex === -1) {
    return res.status(404).json({ message: 'Member not found' });
  }
  const deletedMember = members.splice(memberIndex, 1);
    await writeJSONFile(FILE_PATH, members);
  res.json(deletedMember[0]);
});

module.exports = router;