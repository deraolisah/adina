import React, { useContext } from 'react';
import { RoomContext } from "../context/RoomContext";
import { Menu } from '@headlessui/react';
// import { BsChevronDown } from "react-icons/bs";
import { ChevronDown } from 'lucide-react';

const lis = [
  {name: "1 Adult" },
  {name: "2 Adults" },
  {name: "3 Adults" },
  {name: "4 Adults" },
]


const AdultsDropdown = () => {
  const {adults, setAdults} = useContext(RoomContext);

  return (
    <Menu as='div' className="bg-white w-full h-full relative">
      {/* BTN */}
      <Menu.Button className="flex items-center justify-between w-full h-full pl-8 pr-6"> 
        {adults}
        <ChevronDown className='text-base text-accent-hover' />
      </Menu.Button>

      {/* ITEMS */}
      <Menu.Items as='ul' className="bg-green-200 absolute w-full flex flex-col z-40">
        {lis.map((li, index) => {
          return (
            <Menu.Item 
            onClick={() => setAdults(li.name)}
            as='li' key={index} className="border-b last-of-type:border-b-0 h-12 hover:bg-accent hover:text-white w-full flex justify-center items-center cursor-pointer">
              {li.name} 
            </Menu.Item>
          )
        })}
      </Menu.Items>
    </Menu>
  );
};

export default AdultsDropdown;