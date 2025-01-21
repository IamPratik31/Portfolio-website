import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Home } from './compent/Home';
import About from './compent/About';
import Project from './compent/Project';
import Resume from './compent/Resume';

const root = ReactDOM.createRoot(document.getElementById('root'));

let AllRoute = createBrowserRouter(

  [
    {
      path:'/',
      element: <Home/>
    },

    {
      path:'/About',
      element: <About/>

    },


    {
      path:'/Project',
      element: <Project/>

    },


    {
      path:'/Resume',
      element: <Resume/>

    }

  ]
)

 
root.render(
  <React.StrictMode>
    <RouterProvider router={AllRoute} /> 

     
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
