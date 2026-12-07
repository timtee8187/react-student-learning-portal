import { useState } from 'react'
import Header from './components/Header'
import WelcomeMessage from './components/WelcomeMessage'
import SubjectSection from './components/SubjectSection'
import EnrollmentControls from './components/EnrollmentControls'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [studentCount, setStudentCount] =useState(20)
  const [showDetails, setShowDetails] = useState(true)
  const handleAddStudent = () => {
  setStudentCount(previousCount => previousCount + 1)
}
const handleRemoveStudent = () => {
  setStudentCount(previousCount => Math.max(0, previousCount - 1))
}
  return (
    <>
      <Header />
      <WelcomeMessage 
      name="Timothy"
      studentClass="SS2"
      studentCount={studentCount}/>
      <EnrollmentControls
  onAddStudent={handleAddStudent}
  onRemoveStudent={handleRemoveStudent}
/>
<section>
  <h2>Student Enrollment</h2>

  <p>Enrolled Students: {studentCount}</p>

  {showDetails && (
    <p>
      Welcome to the Student Learning Portal.
      Keep learning and growing!
    </p>
  )}

 </section>

      <SubjectSection />
      <Footer />
    </>
  )
}

export default App