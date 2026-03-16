import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents(prev => [student, ...prev]);
  };

  return (
    <div>
      <h1>Student Admission Portal</h1>
      <div className="container">
        <StudentForm onAddStudent={addStudent} />
        <StudentTable students={students} />
      </div>
    </div>
  );
}

export default App;
