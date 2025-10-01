import './App.css'
import { Tarjeta } from './Tarjeta'

const myStyle = {
  backgroundColor: red,
  borderRadius: 10,
  padding: 10
}

function App() {
  return (
    <>
    <div style={myStyle}>
      <Tarjeta name="Miguel"/>
      <Tarjeta age="25"/>
      <Tarjeta profesion="Mecanico"/>
    </div>
    </>
  )
}

export default App
