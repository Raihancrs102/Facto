import React from 'react'
import Section from './Section';
import FeatureCard from './FeatureCard';

const HowItWorks = () => {
  return (
    <>
    <div className="paystep">
      <Section
        className=''
        preTitle = 'How it works'
        pClassName = 'howit'
        title = 'Simple & Fast Receive Your Payment in 3 Steps!'
        description = 'Empowering businesses with faster cash access, CASA provides a secure, fast, and flexible solution to get early payments for credit card sales.'
        dCalasName = 'how'
    />
      <FeatureCard/>
    </div>
      
    </>

  );
};

export default HowItWorks;