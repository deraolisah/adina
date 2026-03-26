import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';

import AdultsDropdown from '../components/AdultsDropdown';
import KidsDropdown from '../components/KidsDropdown';
import CheckIn from '../components/CheckIn';
import CheckOut from '../components/CheckOut';

import { RoomContext } from '../context/RoomContext';
// import { FaCheck } from "react-icons/fa";
import { Check } from "lucide-react";

import ScrollToTop from "../components/ScrollToTop";

const RoomDetails = () => {
  const {rooms} = useContext(RoomContext)
  const {id} = useParams()
  // console.log(id);

  const room = rooms.find(room => {
    return room.id === Number(id);
  });
  // console.log(room);

  const { name, description, facilities, imageLg, price } = room;

  return (
    <section className=''>
      <ScrollToTop />
      {/* BANNER */}
      <div className='bg-room bg-cover bg-center h-[500px] px-4 relative flex justify-center items-center'>
        {/* OVERLAY */}
        <div className='absolute w-full h-full bg-black/70'></div>

        {/* TITLE */}
        <h1 className='text-6xl text-white z-20 font-primary text-center'> {name} Details </h1>

      </div>

      <div className='container mx-auto'>
        <div className='flex flex-col lg:flex-row h-full py-12'>
          {/* LEFT */}
          <div className='w-full h-full lg:w-[60%] px-6'>
            <h2 className='h2'> {name} </h2>
            <p className='mb-8'> {description} </p>
            <img className='mb-8' src={imageLg} alt='' />
            <div className='mt-12'>
              <h3 className='h3 mb-4'> Room Facilities </h3>
              <p className='hidden mb-12'>
              Lorem ipsum dolor, sit amet consectetur elit. Atque erro corrupti, ratione neno dolor, magni blanditiis dicta aliquid totam libero odit dolorem, natus provident ipsum fugiat autem. Eum, laudantium consectetur?
              </p>
              <div className='grid grid-cols-3 gap-6 mb-12'>
                {facilities.map((item, index) => {
                  // Desctructure Item
                  const { icon, name } = item;
                  return (
                  <div key={index} className='flex items-center gap-x-3 flex-1'>
                    <div className='text-3xl text-accent'>
                      {icon}
                    </div>
                    <div className='text-base'>
                      {name}
                    </div>
                  </div>
                )})}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className='w-full h-full lg:w-[40%]'>
            {/* RESERVATION */}
            <div className='py-8 px-6 bg-accent/20 mb-12'>
              <div className='flex flex-col space-y-4 mb-4'>
                <h3> Your Reservation </h3>
                <div className='h-[60px] '>
                  <CheckIn />
                </div>
                <div className='h-[60px] '>
                  <CheckOut />
                </div>
                <div className='h-[60px] '>
                  <AdultsDropdown />
                </div>
                <div className='h-[60px] '>
                  <KidsDropdown />
                </div>
              </div>
              <button className='bg-accent px-4 py-2 cursor-pointer text-white w-full'>
                Book now for ${price}
              </button>
            </div>

            {/* RULES */}
            <div className='py-8 px-6 bg-accent/20'>
              <h3 className='h3 mb-4'> Hotel Rules </h3>
              <p className='mb-6'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. nulla itaque laboriosam.
              </p>
              <ul className='flex flex-col gap-y-4'>
                <li className='flex items-center gap-x-4'>
                  {/* <FaCheck className='text-accent' /> */}
                  <Check className="text-accent" />
                  Check-in: 3:00 PM - 9:00 PM
                </li>
                <li className='flex items-center gap-x-4'>
                  {/* <FaCheck className='text-accent' /> */}
                  <Check className="text-accent" />
                  Check-out: 1-:30 AM
                </li>
                <li className='flex items-center gap-x-4'>
                  {/* <FaCheck className='text-accent' /> */}
                  <Check className="text-accent" />
                  No Pets
                </li>
                <li className='flex items-center gap-x-4'>
                  {/* <FaCheck className='text-accent' /> */}
                  <Check className="text-accent" />
                  No Smoking
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomDetails;
