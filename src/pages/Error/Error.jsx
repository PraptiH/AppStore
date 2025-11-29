import React from 'react';
import errorImg from '../../assets/error.png';
import { NavLink } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Error = () => {
    return (
        <div>
            <Helmet>
                <title>Error | AppStore</title>
            </Helmet>
            <img className='mx-auto mt-30 rounded-xl max-w-fit' src={errorImg} alt="Error" />
            <NavLink to="/" className="btn btn-neutral mt-10 text-lg mx-auto block w-fit py-1">Go to Home</NavLink>
        </div>
    );
};

export default Error;