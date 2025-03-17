import React from 'react'
import Header from './Components/Header';
import Discover from './Components/Discover';
import Kontak from './Components/Kontak';
import VisiMisi from './Components/VisiMisi';
import Review from './Components/Review';

const index = () => {
  return (
    <div>
        <Header />
        <VisiMisi />
        <Discover />
        <Kontak />
        <Review />
    </div>
  )
}

export default index