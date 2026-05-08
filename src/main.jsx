import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import {createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Home from './components/Pramod/Home.jsx';
import About from './About.jsx';
import Contact from './components/Gungun/Contact.jsx';
import Mywork from './Mywork.jsx';
import Services from './Services.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [{
       path: '',
       element: <Home />
    },
    {
     path: '/about',
     element: <About />
    },
    
    {
      path : '/Mywork',
      element : <Mywork />
    },

    {
      path : '/services',
      element : <Services />
    },

    {
      path: 'Contact',
      element: <Contact />
     },
     
  ]
  }
]);

  createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);