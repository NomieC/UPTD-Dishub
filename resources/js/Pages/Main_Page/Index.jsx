import React from 'react'
import Header from './Components/Header';
import Discover from './Components/Discover';
import Video from './Components/Video';
import VisiMisi from './Components/VisiMisi';
import Review from './Components/Review';
import Status from './Components/Status';
import Navbar from '@/Components/Navbar/Navbar';

const index = () => {
  return (
    <div className='bg-gray-100 overflow-hidden'>
        <Navbar />
        <Header />
        <Status />
        <VisiMisi />
        <Video />
        <Discover />
        <Review />
    </div>
  )
}

export default index