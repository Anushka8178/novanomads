import React from 'react'
import MainBanner from '../components/Mainbanner'
import Reviews from '../components/Reviews'
import FreqQuestions from '../components/FreqQuestions'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <MainBanner/>
        <Reviews/>
        <FreqQuestions/>
    </div>
  )
}

export default Home