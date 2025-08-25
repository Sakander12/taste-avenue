import React, { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/frontend_assets/assets";
const LoginPopup = ({ setLoginShow }) => {
  const [crurentState, setCurentState] = useState("Login");
  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{crurentState}</h2>
          <img
            onClick={() => setLoginShow(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {crurentState === "Login" ? (
            <></>
          ) : (
            <input type="text " placeholder="Name" required />
          )}

          <input type="email " placeholder="Email" required />
          <input type="password " placeholder="Password" required />
        </div>
        <button>
          {" "}
          {crurentState === "Sign Up" ? "Create Accoutn" : "Login"}
        </button>
        <div className="login-popup-condation">
          <input type="checkbox" name="" id="" required />
          <p>By continuing, i agree to the terms of use & privacy policy</p>
          </div>
          {crurentState === "Login" ? (
            <p>
              Create a new accout? <span onClick={()=>setCurentState('Sign Up')}>Click here</span>
            </p>
          ) : (
            <p>
              Already have an account? <span onClick={()=>setCurentState('Login')}> Login here</span>
            </p>
          )}
       
      </form>
    </div>
  );
};

export default LoginPopup;
