import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';

const MyApp = () => {
    const [installedApps, setInstalledApps] = useState([]);

    useEffect(() => {
        fetch('/appData.json')
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(app => localStorage.getItem(app.id) === 'true');
                setInstalledApps(filtered);
            });
    }, []);


    return (
        <div className='mx-auto w-11/12 mt-20'>
            <Helmet>
                <title>My App</title>
            </Helmet>
            <h2 className='text-3xl font-bold mb-6'>My Installed Apps</h2>
            {installedApps.length === 0 ? (
                <p className='text-lg'>You have not installed any apps yet.</p>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {installedApps.map(app => (
                        <div key={app.id} className='card bg-base-100 shadow-2xl rounded-2xl px-4'>
                            <figure>
                                <img src={app.thumbnail} alt={app.name} className='h-40 object-cover w-full' />
                            </figure>
                            <div className='card-body'>
                                <h2 className='card-title font-bold text-2xl'>{app.name}</h2>
                                <p className='font-medium text-lg'>{app.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyApp;