import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import Mainpage from './Components/Mainpage'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import PrivateRouting from './privaterouting/PrivateRouting'

const RouterLayout = () => {
    const routes=createBrowserRouter([
        // createBrowserRouter is a function from react-router-dom. It takes an array of "route objects" and sets up the navigation logic
        {
            path:"/",
            // this is the base URL.
            // path:"/Home",
            element:<Mainpage/>,
            //outlet need to be used here
            //no need to call nav in every page
            //call in one page and place the pages that need to have the nav as children
            children:[
                {
                    path:"/home",
                    element:<Home/>
                },
            {
            path:"/about",
            element:<About/>
        },
        {
            path:"/contact",
            element:<Contact/>
        },
        {
            path:"/projects",
            element:<Projects/>
        },
        {
            path:"/login",
            element:<Login/>
        },
        {
            path:"/dashboard",
            element:<PrivateRouting>
                <Dashboard/>
            </PrivateRouting>
        }
            
    ]
        }
        
    ])
  return <RouterProvider router={routes}/>
}

export default RouterLayout