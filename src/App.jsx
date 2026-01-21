import './App.css'
import Hero from './components/Hero'
import Home from './components/Home'
import More from './components/More'
import Register from './components/Register'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Chatbot from './components/Chatbot'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Footer from './components/Footer'
import About from './components/About'

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/more" element={<More />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chatbot" element={<Chatbot />} />
        
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
