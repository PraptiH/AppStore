import React, { useContext } from 'react';
import logo from '../../assets/Navbar.png'
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthProvider';
import profile from '../../assets/profile.jpg'

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout()
            .then(() => {
                navigate('/');
            })
            .catch(error => {
                console.log(error);
            });
    }
    return (
        <div className='flex items-center justify-between  w-11/12 mx-auto mt-10'>
            <div className='flex items-center gap-4'>
                <img className='w-15 ' src={logo} alt="" />
                <p className='text-2xl font-bold'>AppStore</p>
            </div>

            <div className='flex items-center gap-4'>
                <NavLink to="/Apps" className={({ isActive }) => (isActive ? 'text-blue-500' : 'text-gray-500')}>Apps</NavLink>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? 'text-blue-500' : 'text-gray-500')}>Profile</NavLink>
                <NavLink to="/myApp" className={({ isActive }) => (isActive ? 'text-blue-500' : 'text-gray-500')}>My App</NavLink>
            </div>

            <div className='flex items-center gap-4'>
                {
                    user && <img className='w-10 h-10 rounded-full border-2' src={user.photoURL ? user.photoURL : profile} title={user.displayName ? user.displayName : 'User'} alt="" />
                }
                

                {
                    user ?
                        (<button onClick={handleLogout} className='bg-blue-500 text-white px-4 py-2 rounded'>Log Out</button>) :
                        (<NavLink to="/login" className='bg-blue-500 text-white px-4 py-2 rounded'>Log In</NavLink>)
                }
            </div>

        </div>

    );
};

export default Navbar;