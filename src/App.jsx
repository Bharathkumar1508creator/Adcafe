import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'
import Navbar from './Navbar/Navbar';
import Hero from './Hero/Hero';
import About from './About/About';
import Gamelist from './Game/Gamelist';





function App() {
  

  return (
    <>
    <Navbar/>
    <Hero id="home"/>
    <About/>
    <Gamelist/>
    
{/* <Gamelist /> */}
    </>
  )
}

export default App
