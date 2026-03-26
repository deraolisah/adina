import React, { useState, useEffect, createContext } from 'react';
import { roomData } from '../assets/data';


// Create Context
export const RoomContext = createContext();


const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState(roomData);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    setTotal(adults + kids);
  }, [adults, kids]);


  // Only show rooms that are available for the selected number of persons
  const handleClick = (e) => {
    e.preventDefault();
    setLoading(true);

    // Filter Rooms based on the total (person)
    // const newRooms = roomData.filter((room) => {
    //   return total <= room.maxPerson;
    // });

    setTimeout(() => {
      // setRooms(newRooms);
      setLoading(false);
    }, 3000);
  };

  return (
    <RoomContext.Provider
      value={{ rooms, checkIn, checkOut, setCheckIn, setCheckOut, adults, setAdults, kids, setKids, handleClick, loading }}
    >
      {children}
    </RoomContext.Provider>
  );
};

export default RoomProvider;