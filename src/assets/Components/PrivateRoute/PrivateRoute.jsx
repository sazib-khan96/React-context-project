import React, { useContext } from 'react';
import { UserContext } from '../../../Context/UserContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user} =  useContext(UserContext)

    if(user) {
        return children
    }
    return <Navigate to='/login'></Navigate>
};

export default PrivateRoute;