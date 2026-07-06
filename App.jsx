import react from 'react'
import {Routes,Route} from 'react-router-dom';
import './App.css'
import Navbar from './pages/Navbar' ;
import Home from './pages/Home' ;
import About from './pages/About' ;
import Project from './pages/Project' ;
import Skills from './pages/Skills' ;
import Contact from './pages/Contact' ;
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  
  return (
    <>
     <Navbar/>
     <Routes>
      <Route path = "/" element = {<Home />}/>
      <Route path = "/About" element = {<About/>}/>
      <Route path = "/Project" element = {<Project/>}/>
      <Route path = "/Skills" element = {<Skills/>}/>
      <Route path = "/Contact" element = {<Contact/>}/>
     </Routes>
     
      
     </>
  )
}

export default App
