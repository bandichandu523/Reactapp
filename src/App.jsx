import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Login from './Components/Login'
import Signup from './Components/Signup'
import Profile from './Components/Profile'
import LandingPage from './Components/landingPage'
import {BrowserRouter, Routes, Route} from 'react-router-dom'


export let userContext = createContext();

function App() {
  const [user, setUser] = useState({})

  return (
    <>
      <BrowserRouter>
      <userContext.Provider value={{user, setUser}}>
        <Routes>
          <Route path='/' element={<LandingPage/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/signup' element={<Signup/>}></Route>
          <Route path='/profile' element={<Profile/>}></Route>
        </Routes>
      </userContext.Provider>
      </BrowserRouter>
    </>
  )
}

export default App
