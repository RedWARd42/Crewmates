import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Create from './pages/Create'
import Details from './pages/Details'
import Edit from './pages/Edit'
import Gallery from './pages/Gallery'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <>
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/Create" element={<Create/>} />
          <Route path="/Gallery/:id" element={<Details/>}/>
          <Route path="/Gallery/:id/Edit" element={<Edit/>} />
          <Route path="/Gallery" element={<Gallery/>}/>
          <Route path="/*" element={<div>
                                      <h1>You are acting SUS!</h1>
                                      <p>Error 404 :(</p>
                                    </div>} />
        </Routes>
      </main>
    </>
  )
}

export default App
