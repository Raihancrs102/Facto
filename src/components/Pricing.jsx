import React from 'react'
import Section from './Section'
import PricingCards from './PricingCards'

const Pricing = () => {
  return (
    <div className='price'>
      <Section 
        preTitle = {'pricing'}
        title = {
            <>
                Simple, Transparent<br/> Pricing  No Hidden Fees!
            </>
        }
         description = {
                <>
                    Trusted by Thousands of Business Owners See what our<br/> satisfied customers have to say about CASA.
                </>
            }
      />
      <PricingCards/>
    </div>
  )
}

export default Pricing
