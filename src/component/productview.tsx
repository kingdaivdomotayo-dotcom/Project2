'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';

const productviews = [
  {
    name: 'srburb',
    image: '/2pd.jpg',
  },
  {
    name: 'srburb',
    image: '/3pd.jpg',
  },
  {
    name: 'srburb',
    image: '/1pd.jpg',
  },
  {
    name: 'srburb',
    image: '/4pd.jpg',
  }
];

function ProductView() {
  return (
    <section
      className='bg-gray-900 py-50 px-4 sm:px-6 md:px-10 lg:px-20'
      id="productviews"
    >
      <div className='max-w-6xl mx-auto text-center'>
        <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4'>
          We send millions of medical items every year
        </h2>
        <p className='text-sm sm:text-base text-emerald-500 mb-10'>
          Come and get items to help people
        </p>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop
        >
          {productviews.map((product, index) => (
            <SwiperSlide key={index}>
              <div className='bg-white rounded-xl shadow-md overflow-hidden mx-auto max-w-xs sm:max-w-sm md:max-w-md'>
                <div className='relative w-full h-[925px] sm:h-[600px]'>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default ProductView;