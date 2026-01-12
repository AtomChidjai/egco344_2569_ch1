const express = require("express");
const path = require("path");
const students = require("./students.json");

// node.js file for API to show gpa

const app = express();
const port = process.env.PORT || 3001;

app.get("/api/students", (req, res) => {
  const dept = req.query.department;
  if (dept) {
    const filtered = students.filter(
      (s) => s.department.toLowerCase() === dept.toLowerCase(),
    );
    return res.json(
      filtered.map((s) => ({
        id: s.id,
        name: s.name,
        department: s.department,
        gpa: s.gpa,
      })),
    );
  }

  const grouped = students.reduce((acc, s) => {
    if (!acc[s.department]) acc[s.department] = [];
    acc[s.department].push({ id: s.id, name: s.name, gpa: s.gpa });
    return acc;
  }, {});

  res.json(grouped);
});

app.get("/api/students/:id", (req, res) => {
  const id = req.params.id;
  const student = students.find((s) => String(s.id) === String(id));
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json({
    id: student.id,
    name: student.name,
    department: student.department,
    gpa: student.gpa,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
