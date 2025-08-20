import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./components/Home";
import DoctorListing from "./components/DoctorListing";


const router = createBrowserRouter([
    { path: '', element: <App/> },
    { path: 'signup', element: <Signup/> },
    { path: 'login', element: <Login/> },
    { path: 'home', element: <Home/> },
    { path: 'doctors', element: <DoctorListing/> },
]);

export default router;