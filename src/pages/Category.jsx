import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { useNavigate } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Lectures from "../assets/video.png"
import Notes from "../assets/notes.png"
import MyLibrary from "../assets/book.png"
import Calendar from "../assets/calendar.png"
import nextHam from "../assets/next(2).png"

import Section from "../components/Section"
const Category = () => {
  const navigate = useNavigate()
  const urlcontent = useParams()
  const [nexthamtoggle, setnexthamtoggle] = useState(false)
  
useEffect(() => {
  window.scrollTo(0, 0);
}, []);


  const handlenextham = () => {
    setnexthamtoggle(!nexthamtoggle)
  }
  const handlevideos = ()=>{
        navigate(`/category/${urlcontent.cat_name}/video`)
  }
  const handlenotes = (type)=>{
        navigate(`/category/${urlcontent.cat_name}/${type}`)

  }
  
  
  

  return (
    <div>
      <Navbar />


      <main className="category-content relative flex">
        {/* {`My name is category ${paramdata.cat_name}`}   */}
        <div className="pt-1 pl-1 block md:hidden group absolute z-20 " onClick={handlenextham}>
          <img src={nextHam} alt="next-ham" className='group-hover:cursor-pointer fixed ' />
        </div>
        <div className={`absolute inset-y-0 z-10 mr-3 bg-[#f5ebe0] shadow-2xl transition-all duration-500 md:static md:shrink-0 ${nexthamtoggle ? "left-0" : "left-[-300px]"}`}>
          <section className="sidebar px-2 flex flex-col gap-6 pt-10 md:pt-4 sticky top-0 w-[30vh] md:w-[40vh] h-[92vh]">

            <div className='flex gap-2 items-center cursor-pointer' onClick={handlevideos}>
              <img src={Lectures} alt="lectures" width={32} />
              <div className='font-sans font-bold md:text-lg'>Lectures</div>
            </div>
            <div className='flex gap-2 items-center '>
              <img src={Notes} alt="notes" width={32} />
              <div className='font-sans font-bold md:text-lg cursor-pointer' onClick={()=>handlenotes("notes")}>Notes</div>

            </div>
            <div className='flex gap-2 items-center '>
              <img src={MyLibrary} alt="library" width={32} />
              <div className='font-sans font-bold md:text-lg cursor-pointer'  onClick={()=>handlenotes("library")}>My Library</div>
            </div>
            <div className='flex gap-2 items-center '>
              <img src={Calendar} alt="calendar" width={32} />
              <div className='font-sans font-bold md:text-lg cursor-pointer' onClick={()=>handlenotes("calendar")}>Calendar</div>
            </div>

          </section>
        </div>
        <Section/>
        


      </main>
       <Footer/>

    </div>
  )
}

export default Category