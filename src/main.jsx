import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home/Home";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import AddTransaction from "./components/AddTransaction/AddTransaction";
import AllTransactions from "./components/AllTransactions/AllTransactions";
import UpdateTransaction from "./components/UpdateTransaction/UpdateTransaction";
import Reports from "./components/Reports/Reports";
import Profile from "./components/Profile/Profile";
import { AuthProvider } from "./AuthContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
  {
    path: "/register",
    element: <Register></Register>,
  },
  {
    path: "/addTransaction",
    element: <AddTransaction/>
  },
  {
    path: "/transactions",
    element: <AllTransactions/>
  },
  {
    path: "/transactions/:id/edit",
    element: <UpdateTransaction/>
  },
  {
    path: "/reports",
    element: <Reports/>
  },
  {
    path: "/profile",
    element: <Profile/>
  }
  
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
     <AuthProvider>

    <RouterProvider router={router} />
     </AuthProvider>
  </StrictMode>,
);
