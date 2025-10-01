import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Tarjeta } from './Tarjeta.jsx'

const personas = [
  {name: "Miguel", age: "25", profesion:"Programador"},
  {name: "Madeleyne", age: "29", profesion:"Programador"},
  {name: "Matias", age: "25", profesion:"Programador"}
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {personas.map(personas => (
      <Tarjeta
        name={personas.name}
        age={personas.age}
        profesion={personas.profesion}
      />
    ))}

  </StrictMode>,
)
