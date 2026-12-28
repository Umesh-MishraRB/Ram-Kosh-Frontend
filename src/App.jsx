import { useState } from 'react'
import Landing from "./pages/Landing"
import Home from "./pages/Home"
import Category from "./pages/Category"
import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'
import Login from './components/Login';
function App() {


  return (
    <>
      <BrowserRouter>
        <div className='bg-[#f5f0eb] min-h-screen w-full'>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            {/* <Route path="/category/:cat_name" element={<Category />} /> */}
            <Route path="/category/:cat_name/:media_type" element={<Category />} />
            <Route path="/Login" element={<Login/>}/>
            
          </Routes>
        </div>
      </BrowserRouter>

    </>
  )
}

export default App
