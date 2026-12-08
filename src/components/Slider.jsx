import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const MySlider = () => {
  return (
    <div className="bg-[#0A0F1C] py-20">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={true}
        pagination={{ clickable: true }}
        loop={true}
      >
        <SwiperSlide><div className="bg-[#2bdf55] p-20 rounded text-white">Project 1</div></SwiperSlide>
        <SwiperSlide><div className="bg-[#ed48b6] p-20 rounded text-white">Project 2</div></SwiperSlide>
        <SwiperSlide><div className="bg-[#336bc6] p-20 rounded text-white">Project 3</div></SwiperSlide>
      </Swiper>
    </div>
  )
}

export default MySlider