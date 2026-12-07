function WelcomeMessage({ name, studentClass, studentCount }) {
  return (
    <section>
      <h2>Welcome, {name}!</h2>

      <p>Class: {studentClass}</p>

      <p>Total enrolled students: {studentCount}</p>

      <p>
        This is your learning portal.
        Explore your subjects and develop your knowledge.
      </p>
    </section>
  )
}

export default WelcomeMessage