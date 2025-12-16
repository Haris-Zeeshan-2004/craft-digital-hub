import React from 'react'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Aboutus from './Pages/Aboutus'
import Course from './Pages/Course'
import Contactus from './Pages/Contactus'
import Services from './Pages/Services'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from './Components/Footer'
import ServiceDetail from './Components/ServicesDetails'
import CardsDetails from './Components/CardsDetails'
import BlogDetail from './Components/BlogsDetails'
import Students from './Pages/Students'
import SignUp from './Pages/SignUp'
import StudentEnquiry from './Pages/StudentEnquiry'

const App = () => {
  return (
    <div className='bg-linear-to-r from-blue-100 to-blue-400'>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/course" element={<Course />} />
        <Route path="/contactus" element={<Contactus />} />
        <Route path="/services" element={<Services />} />
        <Route path="/students" element={<Students />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/studentenquiry" element={<StudentEnquiry />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
        <Route path="/card/:id" element={<CardsDetails />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
      </Routes>
      <Footer />

      <ToastContainer position="top-right" autoClose={2000} />



    </div>
  )
}

export default App