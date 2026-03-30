const Student = require('../models/student');
const { students, getNextId } = require('../data/studentData');

// GET /students - 전체 조회
const getAllStudents = (req, res) => {
  res.json(students);
};

// GET /students/:id - 단일 조회
const getStudentById = (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};

// POST /students - 추가
const createStudent = (req, res) => {
  const { name, age, major, grade } = req.body;
  const newStudent = new Student(getNextId(), name, age, major, grade);
  students.push(newStudent);
  res.status(201).json(newStudent);
};

// DELETE /students/:id - 삭제
const deleteStudent = (req, res) => {
  const index = students.findIndex((s) => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Student not found' });
  const deleted = students.splice(index, 1);
  res.json({ message: 'Deleted', student: deleted[0] });
};

module.exports = { getAllStudents, getStudentById, createStudent, deleteStudent };
