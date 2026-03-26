import React, { useState, useEffect } from 'react';
import LogoWhite from "../assets/img/logo-white.svg";
import LogoDark from "../assets/img/logo-dark.svg";
import { Link } from 'react-router-dom';



const Header = () => {
  const [header, setHeader] = useState(false);

  // useEffect(()=> {
  //   window.addEventListener('scroll', () => {
  //     window.scrollY > 50 ? setHeader(true) : setHeader(false);
  //   });
  // });

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 50 ? setHeader(true) : setHeader(false);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty dependency array means this runs once on mount

  return (
    <header className={`${header ? 'bg-white !py-5 shadow-lg' : 'bg-transparent !py-8'} fixed z-50 w-full transition-all duration-500`}>
      <div className='container mx-auto flex flex-col lg:flex-row items-center gap-y-6 lg:justify-between lg:gap-y-0'>
        {/* LOGO */}
        <Link to='/'>
          {header ? (
            <img className='w-[160px]' src={LogoDark} /> 
          ) : (
            <img className='w-[160px]' src={LogoWhite} />
          )}
        </Link>

        {/* NAV */}
        <nav className={`${header ? "text-primary" : "text-white"} flex flex-wrap justify-center px-4 md:px-0 gap-x-4 gap-y-2 lg:gap-x-8 font-tertiary tracking-[3px] text-[15px] items-center uppercase`}>
          <Link to="/" className='hover:text-accent transition'> Home </Link>
          <a href="" className='hover:text-accent transition'> Rooms </a>
          <Link to="restaurant" className='hover:text-accent transition'> Restaurant </Link>
          <Link to="bar" className='hover:text-accent transition'> Bar </Link>
          <Link to="spa" className='hover:text-accent transition'> Spa </Link>
          <Link to="contact" className='hover:text-accent transition'> Contact </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
