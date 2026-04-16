import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>My Portfolio</h1>
        <p>Frontend Developer</p>
      </header>

      <section className="cards">
        <div className="card">
          <h2>About Me</h2>
          <p>I create modern and responsive websites using React.</p>
        </div>

        <div className="card">
          <h2>Projects</h2>
          <p>Landing pages, dashboards, and web apps.</p>
        </div>

        <div className="card">
          <h2>Contact</h2>
          <p>Email: azimmyrzagulov55@gmail.com</p>
        </div>
      </section>
    </div>
  )
}

export default App