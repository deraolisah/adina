import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
// import { EffectFade, Autoplay } from 'swiper';
import { EffectFade, Autoplay } from 'swiper/modules';

import Img1 from "../assets/img/heroSlider/1.jpg";
import Img2 from "../assets/img/heroSlider/2.jpg";
import Img3 from "../assets/img/heroSlider/3.jpg";


const slides = [
  {
    title: "Your Luxury Hotel For Vacation",
    bg: Img1,
    btnText: "See our rooms",
  },
  {
    title: "Your Luxury Hotel For Vacation",
    bg: Img2,
    btnText: "See our rooms",
  },
  {
    title: "Your Luxury Hotel For Vacation",
    bg: Img3,
    btnText: "See our rooms",
  },
]

const HeroSlider = () => {
  return (
    <Swiper 
      modules={[EffectFade, Autoplay]} 
      effect={'fade'} 
      loop={true} 
      autoplay={{
        delay: 3000, 
        disableOnInteraction: false, 
      }} 
      className='heroSlider h-[580px] lg:h-[700px]'>
        {slides.map((slide, index) => {
        // Destructure Slide
          const {title, bg, btnText } = slide;

          return (
            <SwiperSlide className='h-full relative' key={index}> 
              <div className='z-50 absolute left-1/2 top-1/2 transform -translate-1/2 h-fit text-white text-center flex flex-col gap-2 w-full max-w-4xl mx-auto'>
                <div className='uppercase font-tertiary tracking-[6px] text-xs mt-8 md:m-0'>
                  Just Enjoy and relax
                </div>
                <h1 className='text-[32px] font-primary font-bold uppercase tracking-[2px] lg:text-[68px] leading-tight mb-4'> {title} </h1>
                <button className='btn btn-lg btn-primary bg-accent hover:bg-secondary cursor-pointer transition duration-300 ease-in px-4 py-2 text-lg uppercase font-tertiary mx-auto'>
                  {btnText}
                </button>
              </div>
              <div className='absolute top-0 w-full h-full -z-1'>
                <img className='object-cover h-full w-full' src={bg}alt='' />
              </div>
              {/* OVERLAY */}
              <div className='absolute w-full h-full bg-black/70 top-0 -z-1'></div>
            </SwiperSlide>
          );
        })}
    </Swiper>
  );
};

export default HeroSlider;