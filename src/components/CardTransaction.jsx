import React from 'react'
import Button from './Button';
const tranData = {
    title: 'CASA offers instant, flexible funding from card transactions.',
    text: 'CASA stands out by offering fast, flexible, and transparent funding for business owners who need immediate cash flow from credit card transactions. Here’s what makes us unique',
    btntext: 'Become a Member',
    iconlist: [
        {
            icon: '/images/instant.png',
            text: 'Instant Cash, No Waiting'
        },
        {
            icon: '/images/nohiden.png',
            text: 'No Hidden Fees, No Surprises'
        },
        {
            icon: '/images/pos.png',
            text: 'Seamless POS & Payment Processor '
        },
        {
            icon: '/images/secure.png',
            text: 'Secure & Compliant Transactions'
        },
    ]
}

const CardTransaction = () => {

    const listitems =[]

    for (let index = 0; index < tranData.iconlist.length; index++) {
    const item = tranData.iconlist[index];    
    listitems.push(
      <div key={index} className="itemlist d-flex align-items-center">
        <img src={item.icon} />
        <h4>{item.text}</h4>
      </div>
    );
  }
  return (
    <div className="container contentitem d-flex justify-content-between">
      <div className="casaimg">
        <img src="/images/Cards.png" alt="Receive Money" />
      </div>
      <div className="casacontent">
        <h2>{tranData.title}</h2>
        <p>{tranData.text}</p>
        <div className="casalist">
            {listitems}
        </div>
        <div className="member">
            <Button label={tranData.btntext}/>
        </div>
      </div>
    </div>
  )
}

export default CardTransaction
