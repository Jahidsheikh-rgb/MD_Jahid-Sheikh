import React from 'react';
import Navbar from '../Main/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../Main/Footer';

const Layout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet/>
            <Footer/>
            
        </div>
    );
};

export default Layout;