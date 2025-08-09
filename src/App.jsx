import { useState } from 'react'
import './styles/App.css'
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import About from './pages/about';
import Works from './pages/works';
import Contact from './pages/contact';
import Fotograf from './pages/works/fotograf';
import Web from './pages/works/web';
import Analog from './pages/works/analog';


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/works" element={<Works />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/works/fotograf" element={<Fotograf />} />
        <Route path="/works/web" element={<Web />} />
        <Route path="/works/analog" element={<Analog />} />
      </Routes>
    </div>
  )
}

export default App
