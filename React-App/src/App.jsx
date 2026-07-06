import Card from './components/Card'
import './App.css'

// App is the ROOT functional component.
// Notice we use the SAME <Card /> three times but pass DIFFERENT props.
// One component definition -> many reusable outputs. That's reusability.

function App() {
  return (
    <div className="app">
      <h1>React Fundamentals</h1>
      <p className="subtitle">Functional components, props &amp; reusability</p>

      <div className="card-grid">
        <Card
          emoji="🧩"
          title="Functional Components"
          description="A component is a function that returns JSX."
        />
        <Card
          emoji="📦"
          title="Props"
          description="Pass data into a component from its parent."
        />
        <Card
          emoji="♻️"
          title="Reusability"
          description="Write once, render anywhere with different props."
        />
      </div>
    </div>
  )
}

export default App
