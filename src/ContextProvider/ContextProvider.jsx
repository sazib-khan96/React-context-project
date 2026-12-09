import React from 'react';
import { UserContext } from './../assets/Context/UserContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.init';

const ContextProvider = ({children}) => {

    const userInfo = (email,password) => {
           return createUserWithEmailAndPassword(auth,email,password)
    }
   
    const signInwithEmail =(email,password ) => {
      return signInWithEmailAndPassword(auth,email,password)
    }

    const UserAuth = {
         userInfo,
         signInwithEmail,
    }
    
    return (
        <UserContext.Provider value={UserAuth}>
            {children}
        </UserContext.Provider>
    );
};

export default ContextProvider;