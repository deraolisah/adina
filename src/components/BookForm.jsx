import React, { useContext, useState } from 'react';
import CheckIn from "./CheckIn";
import CheckOut from "./CheckOut";
import AdultsDropdown from "./AdultsDropdown";
import KidsDropdown from "./KidsDropdown";
import { RoomContext } from '../context/RoomContext';
import BookingModal from './BookingModal';
import { Button } from "@mui/material";


const BookForm = () => {
  const { loading } = useContext(RoomContext);
  const { handleClick } = useContext(RoomContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    // handleClick(e);
    setIsModalOpen(true);
  };


  return (
    <>
      <form className='h-[300px] w-full flex flex-col md:flex-row bg-white md:h-[70px]'>
        <div className='flex flex-1 flex-col justify-start w-full h-full md:flex-row'>
          <div className='flex-1 border-b md:border-b-0 md:border-r  border-accent'>
            <CheckIn />
          </div>
          <div className='flex-1 border-b md:border-b-0 md:border-r border-accent'>
            <CheckOut />
          </div>
          <div className='flex-1 border-b md:border-b-0 md:border-r border-accent'>
            <AdultsDropdown />
          </div>
          <div className='flex-1'>
            <KidsDropdown />
          </div>
        </div>

        {/* BTN */}
        <button onClick={openModal} type='submit' className='bg-accent text-white font-bold py-3 px-12 hover:bg-secondary cursor-pointer transition duration-300 ease-in-out flex items-center justify-center' disabled={loading}>
          {loading ? "Checking..." : "Check Now"}
        </button>

        {/* BTN */}
        {/* <Button onClick={openModal} variant="contained" color="primary" size="large" className='rounded-none'>
          Check Now
        </Button> */}
      </form>

      {/* Booking Modal */}
      {isModalOpen && <BookingModal isOpen={isModalOpen} closeModal={() => setIsModalOpen(false)} />}
    </>
  );
};

export default BookForm;
