import React, { useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "react-toastify";
import Loginbg from "../data/Login.mp4";
import google from "../assets/google.png";
import { AuthContext } from "../contexts/AuthContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const {user, checkAuth} = useContext(AuthContext)
  const [searchParams, setSearchParams] = useSearchParams();
 

  const handleauth = () => {
    window.location.href = "https://ram-kosh-backend.onrender.com/auth/google";
  };

 useEffect(() => {
    const status = searchParams.get("login");

    const handleLogin = async () => {
        if (status === "success") {
            const loggedInUser = await checkAuth();

            if (loggedInUser) {
                toast.success(
                    `${loggedInUser.username} logged in`
                );
                navigate("/home", { replace: true });
            } else {
                toast.error("Unable to verify login session");
                navigate("/login", { replace: true });
            }
        }

        if (status === "failed") {
            toast.error("Google login failed");
            navigate("/login", { replace: true });
        }
    };

    if (status) handleLogin();
}, [searchParams, checkAuth, navigate]);

  return (
    <div className="absolute top-0 min-h-screen w-full bg-[#f5f0eb] bg-[radial-gradient(#7c2d1220_1px,transparent_1px)] bg-[size:20px_20px]">
      <div className="w-[90%] sm:w-[85%] lg:w-[75%] xl:w-[65%] mx-auto flex flex-col md:flex-row gap-0 pb-2 pl-2 pt-14">
        <div className="video w-full md:w-1/2 rounded-md">
          <video
            src={Loginbg}
            autoPlay
            loop
            muted
            playsInline
            className="h-[45vh] sm:h-[55vh] md:h-[70vh] lg:h-[85vh] w-full object-cover rounded-md"
          ></video>
        </div>

        <div className="login-credentials w-full md:w-1/2 items-center flex flex-col justify-center relative py-8 md:py-0 md:px-4">
          <p className="mb-4 sm:mb-6 font-bold text-xl sm:text-2xl lg:text-3xl font-sans text-center">
            Welcome To RamKosh
          </p>

          <p className="mb-4 font-semibold text-sm sm:text-base text-center font-sans">
            A Spiritual Kosh of Dharma, Divinity, and Heritage
          </p>

          <button
            onClick={handleauth}
            className="flex items-center gap-2 bg-yellow-500 px-6 sm:px-8 py-2 rounded-full font-bold font-sans border-2 border-black hover:bg-yellow-400 transition-colors cursor-pointer"
          >
            <img src={google} alt="google" className="w-5 h-5 object-contain" />
            <span>Continue with Google</span>
          </button>

          <div className="md:absolute md:bottom-4 font-semibold text-[11px] sm:text-[12px] mt-12 md:mt-0 text-center">
            <span>
              &copy; 2026 Ramkosh. All rights reserved{" "}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-[#D4AF37] group">
                  Developed by{" "}
                  <span className="group-hover:font-bold duration-100">
                    Umesh Kumar Mishra
                  </span>
                </span>
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
