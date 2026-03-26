import React from 'react';
import Menu from "../components/Menu.jsx";
import ScrollToTop from '../components/ScrollToTop';

const Restaurant = () => {
  return (
    <section className=''>
      <ScrollToTop />
      {/* BANNER */}
      <div className='w-full bg-room bg-cover bg-center h-[500px] px-4 relative flex flex-col justify-center items-center'>
        {/* OVERLAY */}
        <div className='absolute w-full h-full bg-black/70'></div>

        {/* TITLE */}
        <h1 className='text-4xl md:text-6xl text-white z-20 font-primary text-center'> Welcome to our Restaurant! </h1>
        <p className='text-lg mt-4 text-white z-20 text-center'>Here you can find information about our menu, opening hours, and more.</p>

      </div>


      <div className='container mx-auto'>
        <div className='flex flex-col items-center h-full py-12'>
          {/* <p className='text-lg mt-4'>Here you can find information about our menu, opening hours, and more.</p> */}
          <p className='text-lg mt-4'>Feel free to explore and make a reservation!</p>
          {/* Add more content or components related to the restaurant here */}
          {/* For example, you can add a menu component, reservation form, etc. */}
          <Menu />
          {/* <ReservationForm /> */}
          {/* <OpeningHours /> */}
          {/* <ContactInfo /> */}
          {/* Add any other relevant components or information about the restaurant */}
        </div>
      </div>
    </section>
  )
}

export default Restaurant;