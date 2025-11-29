import React, { createContext } from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/footer';
import Toast from 'daisyui/components/toast';
import { Toaster } from 'react-hot-toast';


const Context = createContext();

const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            {/* <Apps></Apps> */}
            <Context.Provider value={{}}>
                <Toaster/>
                <Outlet></Outlet>
            </Context.Provider>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;