
import { useContext, useState } from "react";
import { Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Login from "./components/Login";
import { AuthContext } from "./contexts/AuthContext";
import { Navigate } from "react-router";
import Loader from "./components/Loader";
import { ToastContainer } from "react-toastify";
import NotFound from "./components/NotFound";
function App() {

    const { isAuthenticated, loading } = useContext(AuthContext);

    if (loading) return <Loader />;

    return (
        <>
            <div className="bg-[#f5f0eb] min-h-screen w-full">

                <Routes>


                    <Route
                        path="/"
                        element={<Landing user="Logged out successfully" />}
                    />

                    <Route path="/Login" element={<Login />} />

                    <Route
                        path="/home"
                        element={isAuthenticated ? <Home /> : <Navigate to="/Login" replace />}
                    />

                    <Route
                        path="/category/:cat_name/:media_type"
                        element={isAuthenticated ? <Category /> : <Navigate to="/Login" replace />}
                    />
                    <Route
                        path="/*"
                        element={<NotFound/>}
                    />
                    
                  
                </Routes>
            </div>  
        </>
    );
}

export default App;
