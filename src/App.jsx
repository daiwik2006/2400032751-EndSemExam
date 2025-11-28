import React, { useReducer } from 'react'
import './App.css'

const initialStudents = [
  { id: 1, name: 'Alice Johnson', status: 'Unknown' },
  { id: 2, name: 'Brian Smith', status: 'Unknown' },
  { id: 3, name: 'Carla Gomez', status: 'Unknown' },
  { id: 4, name: 'Daniel Lee', status: 'Unknown' },
  { id: 5, name: 'Emma Brown', status: 'Unknown' }
]

function reducer(state, action) {
  switch (action.type) {
    case 'MARK_PRESENT':
      return state.map(s => s.id === action.payload ? { ...s, status: 'Present' } : s)
    case 'MARK_ABSENT':
      return state.map(s => s.id === action.payload ? { ...s, status: 'Absent' } : s)
    case 'RESET':
      return state.map(s => ({ ...s, status: 'Unknown' }))
    default:
      return state
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents)

  const presentCount = students.filter(s => s.status === 'Present').length
  const absentCount = students.filter(s => s.status === 'Absent').length

  return (
    <div id="root">
      <h1>Student Attendance Tracker</h1>

      <div className="attendance-container">
        <div className="controls">
          <button className="btn reset" onClick={() => dispatch({ type: 'RESET' })}>
            Reset Attendance
          </button>
          <div className="summary">
            <strong>Present:</strong> {presentCount} &nbsp; | &nbsp; <strong>Absent:</strong> {absentCount}
          </div>
        </div>

        <ul className="students-list">
          {students.map(student => (
            <li key={student.id} className="student-row">
              <span className="student-name">{student.name}</span>
              <div className="buttons">
                <button
                  className={`btn present ${student.status === 'Present' ? 'active' : ''}`}
                  onClick={() => dispatch({ type: 'MARK_PRESENT', payload: student.id })}
                >
                  Present
                </button>
                <button
                  className={`btn absent ${student.status === 'Absent' ? 'active' : ''}`}
                  onClick={() => dispatch({ type: 'MARK_ABSENT', payload: student.id })}
                >
                  Absent
                </button>
              </div>
            </li>
          ))}
        </ul>

        <h2>Final Attendance</h2>
        <div className="table-wrap">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={s.id} className={s.status === 'Present' ? 'row-present' : s.status === 'Absent' ? 'row-absent' : ''}>
                  <td>{idx + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
