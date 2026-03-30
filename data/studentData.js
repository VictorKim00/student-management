const Student = require('../models/student');

let students = [
  new Student(1, 'Kim Yusin', 20, 'Computer Science', 'A'),
  new Student(2, 'Lee Sumin', 22, 'Mathematics', 'B'),
];

let nextId = 3;

module.exports = { students, getNextId: () => nextId++ };
