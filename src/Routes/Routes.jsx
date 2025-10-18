import { createBrowserRouter } from "react-router";
import MainLayout from "../Components/MainLayout/MainLayout";
import Home from "../Components/Home/Home";
import Register from "../Components/Register/Register";
import LogIn from "../Components/LogIn/LogIn";

export const router = createBrowserRouter([
    {
        path:"/",
        Component: MainLayout,
        children:[
            {
                index: true,
                Component: Home
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/login",
                Component:LogIn
            }
        ]
    }
])