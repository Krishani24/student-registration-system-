// In-memory mock database for demo (replace with MongoDB later)
let students = [];
let nextId = 1;

class Student {
  constructor(name, email, age) {
    this._id = nextId++;
    this.name = name;
    this.email = email;
    this.age = age;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static find() {
    return students.slice(); // return copy
  }

  static findById(id) {
    return students.find(s => s._id == id) || null;
  }

  static findByIdAndUpdate(id, update, options = {}) {
    const index = students.findIndex(s => s._id == id);
    if (index === -1) return null;
    students[index] = { ...students[index], ...update, updatedAt: new Date() };
    return students[index];
  }

  static findByIdAndDelete(id) {
    const index = students.findIndex(s => s._id == id);
    if (index === -1) return null;
    return students.splice(index, 1)[0];
  }

  save() {
    // Check unique email
    if (students.some(s => s.email === this.email)) {
      throw new Error('Email already exists');
    }
    students.push(this);
    return this;
  }
}

module.exports = Student;
