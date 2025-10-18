import Button from "./Button";
import React from 'react'

const Section = ({
    className='',
    preTitle,
    title,
    description,
    pClassName = '',
    showButton = false,
    buttonLabel ='Get Started',
    buttonType ='button',
    isFirstHeading = false
}) => {
  return (
    <div className="container">
        <div className={`text-container d-flex flex-column align-items-center ${className}`}>
            {preTitle && <p className={`ptitle ${pClassName}`}>{preTitle}</p>}
            {isFirstHeading ? <h1>{title}</h1> : <h2>{title}</h2>}
            {description && <p>{description}</p>}
            {showButton && (
                <div className="get-btn d-flex">
                    <Button type={buttonType} label={buttonLabel}/>
                </div>
            )}
        </div>
    </div>
  );
};

export default Section
