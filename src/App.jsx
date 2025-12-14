import './App.css'
import { Route, Routes } from 'react-router-dom'
import VistaJuego from './pages/VistaJuego'
import HomePage from './pages/HomePage'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/vistajuego' element={<VistaJuego />} />
      </Routes>
    </>
  )
}

export default App
