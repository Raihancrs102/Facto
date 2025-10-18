import React from 'react'
import Section from './Section'
import Testimonial from './Testimonial'
const Reviews = () => {
  return (
    <div className='reviews'>
        <Section
            preTitle = {'Reviews'}
            title = {
            <>
                Hear What Customers Say<br/>About CASA!
            </>
            }
            description = {
            <>
                Trusted by Thousands of Business Owners See what our<br/>satisfied customers have to say about CASA.
            </>
            }
            isFirstHeading = {false}
        />
        <Testimonial/>
      
    </div>
  )
}

export default Reviews
