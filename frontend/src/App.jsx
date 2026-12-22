import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import {Routes,Route} from 'react-router-dom'
import './App.css'
import BooksPage from './pages/BooksPage'
import LoginPage from './pages/LoginPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ErrorPage from './pages/ErrorPage'
import NavBar from './components/NavBar'

function App() {

  return (
    <>
      <NavBar />
      <Routes>
         <Route path='/' element={<HomePage/>}></Route>
         <Route path='/books' element={<BooksPage/>}/>
         <Route path='/login' element={<LoginPage/>}/>
         <Route path='/contact' element={<ContactPage/>}/>
         <Route path='*' element={<ErrorPage/>}/>
       </Routes> 

    </>
  )
}

export default App
