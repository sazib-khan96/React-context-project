import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Pages/Home';
import Regestration from '../Components/Regestration/Regestration';
import Login from '../Components/Login/Login';
import Condition from '../Pages/Condition/Condition';



 export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children : [
            {
                index: true,
                Component: Home
            },
            {
                path: 'regestration',
                Component: Regestration,
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'condition',
                Component : Condition
            }
        ]
    }
   
])