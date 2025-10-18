import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonial = () => {
    const testimonialData = [
        {
           logo: '/images/adyen.png',
           title: 'Game-Changer for My Business!',
           text: 'CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus.!',
           image: '/images/michael.png',
           pname: 'Michael R',
           designation: 'Restaurant Owner'
        },
        {
           logo: '/images/axway.png',
           title: 'Fast, Reliable, and Stress-Free!',
           text: 'CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus.!',
           image: '/images/sarah.png',
           pname: 'Sarah M',
           designation: 'Cafe Owner'
        },
        {
           logo: '/images/axway.png',
           title: 'Fast, Reliable, and Stress-Free!',
           text: 'CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus.!',
           image: '/images/sarah.png',
           pname: 'Sarah M',
           designation: 'Cafe Owner'
        },
        {
          logo: '/images/adyen.png',
          title: 'Game-Changer for My Business!',
          text: 'CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus.!',
          image: '/images/michael.png',
          pname: 'Michael R',
          designation: 'Restaurant Owner'
        },
    ]
  return (
    <div className='container'>
      <Swiper
      modules={[ Pagination, Autoplay]}
      spaceBetween={36}
      slidesPerView={2}
      pagination={{
         el: '.custom-swiper-pagination',
         clickable: true 
        }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}

      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      
        {testimonialData.map((test, index) =>(
          <SwiperSlide key={index}>
            <div className="testimonial">
                <div className="star d-flex justify-content-between align-items-center">
                    <img src="/images/star.png" alt="Star" />
                    <img src={test.logo} alt="Company Logo" />
                </div>
                <div className="content">
                    <h4><q>{test.title}</q></h4>
                    <p>{test.text}</p>
                </div>
                <div className="ownername d-flex align-items-center">
                    <img src={test.image} alt={test.pname} style={{width: 56, height: 56}}/>
                    <div className="name">
                        <h5>{test.pname}</h5>
                        <p>{test.designation}</p>
                    </div>
                </div>
            </div>
          </SwiperSlide>
        ))}
    </Swiper>
      <div className="custom-swiper-pagination"/>
    </div>
  )
}

export default Testimonial
