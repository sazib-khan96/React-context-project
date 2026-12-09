import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import './index.css'
import App from './App.jsx'
import { router } from './assets/Router/Router.jsx'
import ContextProvider from './ContextProvider/ContextProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ContextProvider>
     <RouterProvider router={router}></RouterProvider>
   </ContextProvider>
  </StrictMode>,
)
