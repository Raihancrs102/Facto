import React from 'react'
import Button from './Button'

const PricingCards = () => {
    const cardData = [
        {
        planName: 'Basic Plan',
        rate: '2%',
        discount: 'Discount Rate',
        text: 'For businesses processing up to $10,000/month',
        footer: {
            text1: 'Instant Fund Transfers',
            text2: 'Real-time Transaction Monitoring',
            text3: 'Seamless POS Integration',
            text4: '24/7 Customer Support',
        },
        className: 'basic',
    },
    {
        planName: 'Enterprise Plan',
        rate: 'Custom Rate',
        discount: '',
        text: 'Tailored for high-volume businesses',
        footer: {
            text1: 'Instant Fund Transfers',
            text2: 'Real-time Transaction Monitoring',
            text3: 'Seamless POS Integration',
            text4: '24/7 Customer Support',
        },
        className: 'custom',
    },
    {
        planName: 'Growth Plan',
        rate: '1.5%',
        discount: 'Discount Rate',
        text: ' For businesses processing up to $10,000 – $50,000/month',
        footer: {
            text1: 'Instant Fund Transfers',
            text2: 'Real-time Transaction Monitoring',
            text3: 'Seamless POS Integration',
            text4: '24/7 Customer Support',
        },
        className: 'growth',
    },
    ]
  return (
    <div className='container carditems'>
      <div className="d-flex justify-content-between">
        {cardData.map((card, index) =>
            <div key={index} className="col">
                <div><h4>{card.planName}</h4></div>
                <div><h2>{card.rate}<sub>{card.discount}</sub></h2></div>
                <div><Button type={'button'} label={'Get Started'}/></div>
                <div><h5>{card.text}</h5></div>
                <div className="includes">
                    <h5>What's Include?</h5>
                    {Object.values(card.footer).map((item, index) => (
                        <ul key={index} className="list-unstyled d-flex align-items-center">
                        <li><img src="/images/checkmark.png" alt="" /></li>
                        <li><h6>{item}</h6></li>
                        </ul>
                    ))}
                </div>

            </div>
        )}
      </div>
    </div>
  )
}

export default PricingCards
