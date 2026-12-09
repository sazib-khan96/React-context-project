import React, { useContext } from "react";
import { NavLink } from "react-router";
import { UserContext } from "../../Context/UserContext";

const Navigation = () => {
  
  return (
    <nav className="mx-auto max-w-7xl p-3 ">
      <ul className="flex gap-5 items-center justify-center">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/regestration">Ragestration</NavLink>
        </li>
        <li>
          <NavLink to="/login">Login</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
