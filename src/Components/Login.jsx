import React, { useContext, useState } from "react";
import { userContext } from "../App";
import { useNavigate } from "react-router-dom";

const Login = () => {

  // Context
  const { user } = useContext(userContext);

  // Navigate
  const navigate = useNavigate();

  // Login State
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Login Validation
  const handleLogin = () => {

    if (
      loginData.email === user.email &&
      loginData.password === user.password
    ) {

      alert("Login Successful");

      navigate("/profile");

    } else {

      alert("Invalid Email or Password");

    }
  };

  return (
    <div className="w-[375px] h-[812px] bg-[#F7F8F9] relative">

      <div className="absolute top-[40px] left-[20px]">

        {/* Heading */}
        <h1
          className="
            w-[188px]
            h-[69px]
            text-left
            text-[28px]
            leading-[36px]
            font-medium
            text-[#1D2226]
          "
        >
          Signin to your <br /> PopX account
        </h1>

        {/* Description */}
        <p
          className="
            mt-[14px]
            w-[232px]
            h-[48px]
            text-left
            text-[18px]
            leading-[26px]
            font-normal
            text-[#1D2226]
            opacity-60
          "
        >
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
        </p>

        {/* Email */}
        <div className="mt-[33px] relative">

          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF]">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={loginData.email}
            onChange={handleChange}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
            "
          />
        </div>

        {/* Password */}
        <div className="mt-[23px] relative">

          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF]">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={loginData.password}
            onChange={handleChange}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
            "
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="
            mt-[24px]
            w-[335px]
            h-[46px]
            bg-[#6C25FF]
            rounded-[6px]
            text-white
            text-[16px]
            font-medium
          "
        >
          Login
        </button>

      </div>
    </div>
  );
};

export default Login;