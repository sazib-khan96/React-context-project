import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Home from '../Pages/Home';
import Regestration from '../Components/Regestration/Regestration';
import Login from '../Components/Login/Login';
import Condition from '../Pages/Condition/Condition';
import Profile from '../Pages/Profile/Profile';
import Dashboard from '../Pages/DashBoard/Dashboard';
import PrivateRoute from '../Components/PrivateRoute/PrivateRoute';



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
            },
            {
                path: 'profile',
                element : <PrivateRoute>
                    <Profile></Profile>
                </PrivateRoute>
            },
            {
                path: 'dashboard',
               element : <PrivateRoute>
                <Dashboard></Dashboard>
               </PrivateRoute>
            }
        ]
    }
   
])