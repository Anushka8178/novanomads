import React from 'react'
import Navbar from './components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { useAppContext } from './context/AppContext.jsx'
import Login from './components/Login.jsx'
import Footer from './components/Footer.jsx'
import FillForm from './pages/FillForm.jsx'
import Roadmap from './pages/Roadmap.jsx'
import { ToastContainer } from 'react-toastify';
import RoadmapRedirect from './pages/RoadmapRedirect.jsx'
import Jobs from './pages/Jobs.jsx'
import Contact from './components/Contact.jsx'
import AboutUs from './components/AboutUs.jsx'
import ChatbotPage from './pages/ChatbotPage.jsx'

const App = () => {
  const {user,showUserLogin,roadmapData} = useAppContext()
  return (
    <div>
      <Navbar/>
      {showUserLogin ? <Login/>:null}
      <div>
        <Routes>
          <Route path='/' element = {<Home/>}/>
          <Route path='/form' element = {<FillForm/>}/>
          <Route path='/jobs' element = {<Jobs/>}/>
          <Route path='/contact' element = {<Contact/>}/>
          <Route path='/about' element = {<AboutUs/>}/>
          <Route path='/chatbot' element = {<ChatbotPage/>}/>
          <Route
            path="/roadmap"
            element={
              user && roadmapData ? (
                <Roadmap />
              ) : (
                <RoadmapRedirect/>
              )
            }
          />
        </Routes>
      </div>
      <Footer/>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default App