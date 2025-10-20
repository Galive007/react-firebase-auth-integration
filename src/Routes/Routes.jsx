import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Home from "../Component/Home/Home";
import Login from "../Component/Login/Login";
import Register from "../Component/Register/Register";
import Orders from "../Component/Orders/Orders";
import Profile from "../Component/Profile/Profile";
import PrivateRoutes from "./PrivateRoutes";
import Dashboard from "../Component/Dashboard/Dashboard";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register
            },
            {
                path: '/order',
                element: <PrivateRoutes>
                    <Orders></Orders>
                </PrivateRoutes>
            },
            {
                path: '/profile',
                element: <PrivateRoutes>
                    <Profile></Profile>
                </PrivateRoutes>
            },
            {
                path: 'deshboard',
                element: <PrivateRoutes>
                    <Dashboard></Dashboard>
                </PrivateRoutes>
            }
        ]
    },
]);