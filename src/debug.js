const createCourse = (topic, instructor) => {
  const students = []

  return {
    topic,
    instructor,

    addStudent(name) {
      students.push(name);
    },

    removeStudent(name) {
      const index = students.indexOf(name);
      if (index !== -1) {
        students.splice(index, 1)
      }
    },

    getStudents() {
      return [...students]
    }
  }
}

module.exports = {
  createCourse,
};
