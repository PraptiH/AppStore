import {
  createBrowserRouter,
} from "react-router-dom";
import RootLayout from "../RootLayout/RootLayout";
import Login from "../pages/LogIn/Login";
import Register from "../pages/Register/Register";
import Profile from "../pages/Profile/Profile";
import Error from "../pages/Error/Error";
import Apps from "../pages/Apps/Apps";
import AppDetail from "../pages/AppDetail/AppDetail";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import MyApp from "../pages/MyApp/MyApp";
// import AppSlider from "../components/AppSlider/AppSlider";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <Error />,
    children: [
      {
        index: true,
        Component:Apps,
      },
      {
        path: '/Apps',
        Component: Apps,
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path: '/profile',
        element:<PrivateRoute><Profile /></PrivateRoute>,
      },
      {
        path:'/appDetail/:id',
        element:<PrivateRoute><AppDetail /></PrivateRoute>,
        loader:()=>fetch('/appData.json')
      },
      {
        path:'/myApp',
        element:<PrivateRoute><MyApp /></PrivateRoute>,
        loader:()=>fetch('/appData.json')
      }
    ]
  },
]);