import React from 'react';
import { Outlet } from 'react-router';
import Navigation from './../Components/Navigation/Navigation';

const Root = () => {
    return (
        <div>
            <Navigation></Navigation>
            <main className='mx-auto max-w-7xl p-2'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default Root;   