import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { router } from "./assets/Router/Router.jsx";

import UserProvider from './Provider/UserProvider';

createRoot(document.getElementById("root")).render(
  <StrictMode>
   <UserProvider>
     <RouterProvider router={router}></RouterProvider>
   </UserProvider>
  </StrictMode>,
);
