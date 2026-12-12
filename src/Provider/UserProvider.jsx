import React, { useEffect, useState } from "react";
import { UserContext } from "../Context/UserContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./../Firebase/Firebase.init";

const UserProvider = ({ children }) => {
    const [user,setUser] = useState(null)
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const userLogin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  //    onAuthStateChanged(auth, (currentuser) => {
  //     if(currentuser) {
  //         console.log(currentuser,'if lfkjdglodfpod')
  //     }
  //     else{
  //         console.log('els', currentuser)
  //     }
  //    })

  const signOutUser = () => {
    return signOut(auth)
    
  }

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
       setUser(user)
      } else {
        setUser(null)
      }
    });
    return () => unSubscribe();
  }, []);

  const userInfo = {
    user,
    createUser,
    userLogin,
    signOutUser,
  };

  return (
    <UserContext.Provider value={userInfo}>{children}</UserContext.Provider>
  );
};

export default UserProvider;
