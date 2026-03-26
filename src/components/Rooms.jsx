import React, { useContext } from 'react';
import { RoomContext } from "../context/RoomContext";
import Room from "./Room";

// import { SpinnerDotted } from 'spinners-react';

const Rooms = () => {
  const { rooms, loading } = useContext(RoomContext);

  return (
    <section className='py-14 px-4 md:px-0'>
      {/*  */}
      {loading && (
        <div className='h-screen fixed z-50 bottom-0 top-0 left-0 bg-black/90 w-full flex justify-center items-center'>
          {/* <SpinnerDotted color='white' /> */}
        </div>
      )}
      <div className='container mx-auto lg:px-0'>
        {/* GRID */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mx-auto gap-[30px]'>
          {rooms.map((room) => {
            // console.log(room);
            return <Room key={room.id} room={room} />
          })}
        </div>
      </div>
    </section>
  )
};

export default Rooms;