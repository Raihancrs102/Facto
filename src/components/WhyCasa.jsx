import React from 'react'
import Section from './Section'
import CardTransaction from './CardTransaction'

const WhyCasa = () => {
  return (
    <div className='casaoffers'>
      <Section
        className={'casa'}
        preTitle = {'Why casa different'}
        pClassName = {''}
        title = {
          <>
            Why CASA Stands Out<br/>from the Rest
          </>
        }
        description = {'Empowering businesses with faster cash access, CASA provides a secure, fast, and flexible solution to get early payments for credit card sales.'}
        dCalasName = {'how'}
    />
    <CardTransaction/>
    </div>
  )
}

export default WhyCasa
