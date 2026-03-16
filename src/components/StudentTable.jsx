import React from 'react';

const StudentTable = ({ students }) => {
  return (
    <div className="card table-container">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Admitted Students</h2>
      {students.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', margin: '2rem 0' }}>
          No students registered yet.
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td style={{ fontWeight: '500' }}>{student.name}</td>
                <td style={{ color: 'var(--text-muted)' }}>{student.email}</td>
                <td><span className="badge">{student.course}</span></td>
                <td>{student.age}</td>
                <td>
                  <button 
                    style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.875rem' }}
                    onClick={() => {}} // Could add delete functionality
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentTable;
