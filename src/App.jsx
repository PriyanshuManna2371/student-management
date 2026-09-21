import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Sujit Karmakar",
      roll: "2422",
      department: "Computer Application",
      semester: "7th",
      cgpa: 8.7,
      photo: "/student1.jpeg"
    },
    {
      id: 2,
      name: "Sabyasachi Giri",
      roll: "2437",
      department: "Computer Application",
      semester: "7th",
      cgpa: 8.9,
      photo: "/student2.jpeg"
    },
    {
      id: 3,
      name: "Rohan De",
      roll: "2377",
      department: "Computer Application",
      semester: "7th",
      cgpa: 8.1,
      photo: "/student3.jpeg"
    },
    {
      id: 4,
      name: "Ankana Saha",
      roll: "2068",
      department: "Computer Application",
      semester: "7th",
      cgpa: 8.1,
      photo: "/student4.jpeg"
    }
  ]);

  const sortByCGPA = () => {
    const sortedStudents = [...students].sort(
      (a, b) => b.cgpa - a.cgpa
    );

    setStudents(sortedStudents);
  };

  return (
    <div>
      <Header />

      <main className="container">
        <h1>Student Information Management</h1>

        <button className="sort-btn" onClick={sortByCGPA}>
          Sort by CGPA
        </button>

        <StudentList students={students} />
      </main>

      <Footer />
    </div>
  );
}

export default App;