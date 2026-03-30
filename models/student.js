const Person = require('./person');

class Student extends Person {
  constructor(id, name, age, major, grade) {
    super(id, name, age);
    this.major = major;
    this.grade = grade;
  }

  getInfo() {
    return `${super.getInfo()}, Major: ${this.major}, Grade: ${this.grade}`;
  }
}

module.exports = Student;
