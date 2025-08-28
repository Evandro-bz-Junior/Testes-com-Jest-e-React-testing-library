import { useState } from 'react' 
import './App.css'
import Counter from './components/Counter/Counter'
import { LoginForm } from './components/LoginForm/LoginForm'
import UserProfile from './components/UserProfile/UserProfile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Exercício de Testes</h2>
      <Counter />
      <LoginForm/>
      <UserProfile/>
    </div> 
  )
}

export default App
