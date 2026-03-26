import React, { useState } from 'react';
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import "../styles/datepicker.css";

import { BsCalendar } from 'react-icons/bs';

const CheckOut = () => {
  const [endDate, setEndDate] = useState(false);
  
  return (
    <div className='relative flex flex-row items-center justify-between w-full h-full'>
      <DatePicker 
        className="w-full h-full cursor-pointer text-primary font-medium" 
        selected={endDate}
        placeholderText='Check Out'
        onChange={(date)=> setEndDate(date)}
        />

      <div className='absolute right-6 pointer-events-none'>
        <BsCalendar className='text-accent text-base' />
      </div>
    </div>
  )
};

export default CheckOut;
