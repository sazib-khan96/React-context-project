import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { UserContext } from "../../../Context/UserContext";


const Navigation = () => {
  const {user,signOutUser} = useContext(UserContext)


  
  
  return (
    <nav className="mx-auto max-w-7xl p-3 flex justify-between ">
      <ul className="flex gap-5 items-center justify-center">
        <li><NavLink to="/">Home</NavLink></li>
        <li> <NavLink to="/regestration">Ragestration</NavLink> </li>
        <li><NavLink to="/login">Login</NavLink></li>
       {
        user && <>
         <li><NavLink to="/profile">Profile</NavLink></li>
        <li><NavLink to="/dashBoard">DashBoard</NavLink></li>
        </>
       }
       
      </ul>
      <button onClick={signOutUser} className="border px-5 py-2">{user? 'Log Out' : <Link to='/login'>LogIn</Link>}</button>
    </nav>
  );
};

export default Navigation;
