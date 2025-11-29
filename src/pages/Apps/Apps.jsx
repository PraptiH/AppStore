import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FiDownload } from "react-icons/fi";
import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Apps = () => {

    const settings = {
        autoplay: true,
        infinite: true,
        autoplaySpeed: 1000,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
    };
    const [apps, setApps] = useState([])
    useEffect(() => {
        fetch('appData.json')
            .then(result => result.json())
            .then(data => {
                setApps(data);
            });
    }, []);


    return (
        <div>
            <Helmet>
                <title>App | Home</title>
            </Helmet>
            <div className='mx-auto w-11/12'>
                <Slider {...settings}>
                    {apps.map(app => (
                        <div key={app.id} className="px-2 mt-10 ">
                            <img src={app.banner} alt={app.title} className="rounded-2xl h-60 w-full" />
                            <h2 className="text-center mt-2 font-semibold text-lg shadow-sm">{app.name}</h2>
                        </div>
                    ))}
                </Slider>

                <h2 className="mt-10  text-2xl font-bold">Trending Apps</h2>
                <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6 rounded-2xl">
                    {[...apps]
                        .sort((a, b) => b.rating - a.rating)
                        .slice(0, 4).map(app => (
                            <Link to={`/appDetail/${app.id}`} key={app.id}> 
                            <div key={app.id} className="card bg-base-100  shadow-2xl rounded-2xl px-4">
                                <figure>
                                    <img src={app.thumbnail} alt={app.name} className="h-40 object-cover w-full" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title font-bold text-2xl">{app.name}</h2>
                                    <p className='font-semibold text-lg'>Rating: {app.rating}</p>
                                    <p className=' text-2xl'><FiDownload /></p>
                                </div>
                            </div>
                            </Link>
                        ))}
                </div>


                <h2 className="mt-10  text-2xl font-bold">Education</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 rounded-2xl ">

                    {apps.filter(app => app.category === 'Education').map(app => (
                        <Link to={`/appDetail/${app.id}`} key={app.id}> 
                        <div key={app.id} className="card bg-base-100  shadow-2xl rounded-2xl">
                            <figure>
                                <img src={app.thumbnail} alt={app.name} className="h-40 object-cover w-full" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-bold text-2xl">{app.name}</h2>
                                <p className='font-semibold text-lg'>Rating: {app.rating}</p>
                                 <p className=' text-2xl'><FiDownload /></p>
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>


                <h2 className="mt-10  text-2xl font-bold">Productivity</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {apps.filter(app => app.category === 'Productivity').map(app => (
                         <Link to={`/appDetail/${app.id}`} key={app.id}> 
                        <div key={app.id} className="card bg-base-100  shadow-2xl rounded-2xl">
                            <figure>
                                <img src={app.thumbnail} alt={app.name} className="h-40 object-cover w-full" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-bold text-2xl">{app.name}</h2>
                                <p className='font-semibold text-lg'>Rating: {app.rating}</p>
                               <p className=' text-2xl'><FiDownload /></p>
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>


                <h2 className="mt-10  text-2xl font-bold">Health</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {apps.filter(app => app.category === 'Health').map(app => (
                         <Link to={`/appDetail/${app.id}`} key={app.id}> 
                        <div key={app.id} className="card bg-base-100  shadow-2xl rounded-2xl">
                            <figure>
                                <img src={app.thumbnail} alt={app.name} className="h-40 object-cover w-full" />
                            </figure>
                            <div className="card-body">
                               <h2 className="card-title font-bold text-2xl">{app.name}</h2>
                                <p className='font-semibold text-lg'>Rating: {app.rating}</p>
                                 <p className=' text-2xl'><FiDownload /></p>
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>


                <h2 className="mt-10  text-2xl font-bold">Gaming</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {apps.filter(app => app.category === 'Gaming').map(app => (
                        <Link to={`/appDetail/${app.id}`} key={app.id}>
                        <div key={app.id} className="card bg-base-100  shadow-2xl rounded-2xl">
                            <figure>
                                <img src={app.thumbnail} alt={app.name} className="h-40 object-cover w-full" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-bold text-2xl">{app.name}</h2>
                                <p className='font-semibold text-lg'>Rating: {app.rating}</p>
                                 <p className=' text-2xl'><FiDownload /></p>
                            </div>
                        </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Apps;