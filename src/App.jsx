import { useState } from 'react' 
import './App.css'
import Counter from './components/Counter/Counter'
import { LoginForm } from './components/LoginForm/LoginForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Exercício de Testes</h2>
      <Counter />
      <LoginForm/>
    </div> 
  )
}

export default App
