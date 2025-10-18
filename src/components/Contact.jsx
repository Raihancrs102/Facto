import React from 'react'
import Section from './Section'
import Form from './Form'

const Contact = () => {
  return (
    <div className='contact'>
        <Section
            className={''}
            preTitle = {'Contact'}
            title = {
              <>
                We’re Here to Help – Get in<br/>Touch with CASA
              </>
            }
            description = {
            <>
                Trusted by Thousands of Business Owners See what our<br/>satisfied customers have to say about CASA.
            </>
            }
            pClassName = {''}
            showButton = {false}
            isFirstHeading = {false}
        />
        <Form/>
      
    </div>
  )
}

export default Contact
