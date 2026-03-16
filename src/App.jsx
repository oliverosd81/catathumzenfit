import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <h1>Catathum Zenfit</h1>
        <a href="http://easy.trainingym.com/catathumzenfit" target="_blank" rel="noopener noreferrer">Nuestros Planes</a>
      </div>
    </>
  )
}

export default App
