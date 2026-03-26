import React from 'react';
import { Link } from "react-router-dom";
import { BsArrowsFullscreen, BsPeople } from "react-icons/bs";

const Room = ({ room }) => {
  const { id, name, image, size, maxPerson, description, price } = room;

  return (
    <div className="bg-white shadow-2xl pb-8 group flex flex-1 flex-col items-center p-0">
      {/* IMAGE */}
      <div className='overflow-hidden w-full'>
        <img className='group-hover:scale-110 transition-all duration-300 w-full' src={image} alt='' />
      </div>

      {/*  DETAILS */}
      <div className='bg-white shadow-lg w-full max-w-[300px] mx-auto h-[60px] -translate-y-1/2 flex justify-center items-center uppercase font-tertiary tracking-[1px] font-semibold text-base'>
        <div className='flex justify-between w-[80%]'>
          {/* SIZE */}
          <div className='flex items-center gap-x-2'>
            <div className='text-accent'>
              <BsArrowsFullscreen className="text-[15px]" />
            </div>
            <div className='flex gap-x-1'>
              <div> Size </div>
              <div> {size}m2 </div>
            </div>
          </div>

          {/* ROOM CAPACITY */}
          <div className='flex items-center gap-x-2'>
            <div className='text-accent'>
              <BsPeople className="text-[18px]" />
            </div>
            <div className='flex gap-x-1'>
              <div> Max People </div>
              <div> {maxPerson} </div>
            </div>
          </div>
        </div>
      </div>

      {/* NAME & DESCRIPTION */}
      <div className='text-center bg-accent/0 -mt-2'>
        <Link to={`/room/${id}`}>
          <h3 className='h3 text-lg font-semibold'> {name} </h3>
        </Link>
        <p className='max-w-[300px] mx-auto mb-3 lg:mb-6'> 
          {description.slice(0, 56)} 
        </p>
      </div>

      {/* BTN */}
      <Link to={`/room/${id}`} className='text-white bg-accent hover:bg-transparent hover:text-accent hover:shadow-lg transition-all duration-300 px-4 py-2 border-1 border-accent'>
        Book now from ${price}
      </Link>
    </div>
  )
};

export default Room;