import React, { useState } from 'react';
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import "../styles/datepicker.css";

import { BsCalendar } from 'react-icons/bs';

const CheckIn = () => {
  const [startDate, setStartDate] = useState(false);
  
  
  return (
    <div className='relative flex flex-row items-center justify-between w-full h-full'>
      <DatePicker 
        className="w-full h-full cursor-pointer text-primary font-medium" 
        selected={startDate}
        placeholderText='Check in'
        onChange={(date)=> setStartDate(date)}
        />

      <div className='absolute right-6 pointer-events-none'>
        <BsCalendar className='text-accent text-base' />
      </div>
    </div>
  )
};

export default CheckIn;
