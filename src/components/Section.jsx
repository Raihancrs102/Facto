import Button from "./Button";
import React from 'react'

const Section = ({
    className,
    preTitle,
    title,
    description,
    pClassName = '',
    showButton = false,
    buttonLabel ='Get Started',
}) => {
  return (
    <div className="container">
        <div className={`text-container ${className}`}>
            {preTitle && <p className={`ptitle ${pClassName}`}>{preTitle}</p>}
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {showButton && (
                <div className="get-btn d-flex">
                    <Button label={buttonLabel}/>
                </div>
            )}
        </div>
    </div>
  );
};

export default Section
