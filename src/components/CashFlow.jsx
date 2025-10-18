import React from 'react'
import Section from './Section'
import Button from './Button'

const CashFlow = () => {
  return (
    <div className='cashflow'>
      <Section
        className={''}
        preTitle = {''}
        pClassName = {''}
        title = {'Unlock Instant Cash Flow for Your Business!'}
        description = {
            <>
            Running a business shouldn’t mean waiting weeks for credit card payments to clear.<br/>With CASA, you can convert your daily transactions into instant cash.
            </>
            }
        dCalasName = {''}
        showButton = {true}
        buttonLabel = {"Let's get started"}
        isFirstHeading = {true}
      />
    </div>
  )
}

export default CashFlow
