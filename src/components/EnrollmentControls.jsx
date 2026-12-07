function EnrollmentControls({ onAddStudent, onRemoveStudent }) {
  return (
    <div>
      <button onClick={onAddStudent}>
        Add Student
      </button>

      <button onClick={onRemoveStudent}>
        Remove Student
      </button>
    </div>
  )
}

export default EnrollmentControls