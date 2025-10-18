import React from 'react'
import Button from './Button'

const Form = () => {
  return (
    <div className='container d-flex justify-content-between align-items-center'>
        <div className="form">
            <div className="title"><h2>Have Questions? Feel Free to<br/>Reach Out!</h2></div>
            <div style={{marginBottom: '36px'}}>
            <label for="name" className="form-label">Name</label>
            <input type="text" className="form-control" id="name" placeholder="Full name"/>
            </div>
            <div style={{marginBottom: '36px'}}>
            <label for="email" className="form-label">Email*</label>
            <input type="text" required className="form-control" id="email" placeholder="Email"/>
            </div>
            <div style={{marginBottom: '36px'}}>
            <label for="bname" className="form-label">Business Name</label>
            <input type="text" className="form-control" id="bname" placeholder="Company name"/>
            </div>
            <div style={{marginBottom: '74px'}}>
            <label for="message" className="form-label">Message*</label>
            <textarea required className="form-control" id="message" rows="7" placeholder='Write your opinion'/>
            </div>
            <Button type={'button'} label={'Send Message'}/>
        </div>
        <div className="formimg">
            <img src="/images/formCards.png" alt="Total user" />
        </div>
    </div>
  )
}

export default Form
