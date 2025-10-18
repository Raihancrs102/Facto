import React from "react";
import Button from "./Button";

const Navigation = () => {
    const navitem = [
        {
            title: 'Services',
        },
        {
            title: 'How is works',
        },
        {
            title: 'Why is different',
        },
        {
            title: 'Reviews',
        },
        {
            title: 'Pricing',
        },
        {
            title: 'Contact',
        },
    ]


    return (
    <>
    <div className="header">
        <nav className="navbar navbar-expand">
            <div className="container-fluid d-flex justify-content-between">
                <div>
                    <a href="#">
                    <img src="images/Casa logo.png" alt="facto"/>
                    </a>
                </div>
                <div className="collapse navbar-collapse d-flex justify-content-center">
                <ul className="navbar-nav d-flex justify-content-between align-items-center">
                    {navitem.map((navtitle, index) => (
                        <li key={index} className="nav-item">
                        <a className="nav-link" href="#">{navtitle.title} </a>
                    </li>
                    ))}
                </ul>
                </div>
                <div className="nav-btns">
                    <Button type='button' className='btn-in' label='Sign In'/>
                    <Button type='button' className='btn-up' label='Sign Up'/>
                    
                </div>
            </div>
        </nav>
    </div>
    </>
    );
}

export default Navigation;