import React from 'react';
import HeroSlider from '../components/HeroSlider';
import BookForm from "../components/BookForm";
import Rooms from "../components/Rooms";

const Home = () => {
  return (
    <>
      <HeroSlider />
      <div className='lg:container mx-auto relative'>
        <div className='bg-accent/10 p-4 lg:p-0 lg:shadow-xl lg:absolute lg:-top-12 lg:left-0 lg:right-0 lg:z-30'>
          <BookForm />
        </div>
        <Rooms />
      </div>
    </>
  )
};

export default Home;
