import { createBrowserRouter, Navigate } from "react-router";
import Login from "../features/pages/Login.jsx";
import Register from "../features/pages/Register.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
])