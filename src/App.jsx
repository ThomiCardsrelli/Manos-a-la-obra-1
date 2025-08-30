import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  return (
    <div>
      <h2>Tareas para programación web</h2>
      <form action="/enviar-respuesta">
        <input type="text" placeholder="Ingrese una tarea" required />
        <button type="submit">Agregar</button> 
        <br />
        <label><input type="checkbox" /> <s>Manos a la obra 5</s></label> <br />
        <label><input type="checkbox" /> Manos a la obra 4</label> <br />
        <label><input type="checkbox" /> Manos a la obra 3</label> <br />
        <label><input type="checkbox" /> Manos a la obra 2</label> <br />
        <label><input type="checkbox" checked /> Manos a la obra 1</label>
      </form>
    </div>
  )
}


export default App
