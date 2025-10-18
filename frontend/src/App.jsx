import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import LogIn from './pages/LogIn'

const App = () => {
  return (
    <Routes>
      <Route path='/login' element={<LogIn/>} />
      <Route path='/signup' element={<SignUp/>} />
    </Routes>
  )
}

export default App
