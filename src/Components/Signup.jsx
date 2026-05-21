import React, { useContext, useState } from "react";
// import { useContext } from "react";
import { userContext } from "../App";
import { useNavigate } from "react-router-dom";

const Signup = () => {


  const { setUser } = useContext(userContext);
  const navigate = useNavigate();
 
  const [userProfile, setUserProfile] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    password: "",
    companyName: "",
    agency: "Yes",
  });

 
  const signupUser = (e) => {
    const { name, value } = e.target;

    setUserProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
  const handleSignup = (e) => {
    e.preventDefault();
    setUser(userProfile);
    navigate("/profile");

    console.log("Stored User:", userProfile);
  };

  return (
    <div className="w-[375px] h-[812px] bg-[#F7F8F9] relative">

      <div className="absolute top-[40px] left-[20px]">

        <h1
          className="
            w-[188px]
            text-[28px]
            leading-[36px]
            font-medium
            text-[#1D2226]
          "
        >
          Create your <br /> PopX account
        </h1>

      
        <div className="mt-[30px] relative">
          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] font-medium">
            <span className="text-[#6C25FF]">Full Name</span>
            <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            value={userProfile.fullName}
            onChange={signupUser}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
              text-[14px]
            "
          />
        </div>

        {/* Phone Number */}
        <div className="mt-[23px] relative">
          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] font-medium">
            <span className="text-[#6C25FF]">Phone number</span>
            <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="phoneNumber"
            placeholder="Enter phone number"
            value={userProfile.phoneNumber}
            onChange={signupUser}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
              text-[14px]
            "
          />
        </div>

        {/* Email */}
        <div className="mt-[23px] relative">
          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] font-medium">
            <span className="text-[#6C25FF]">Email address</span>
            <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={userProfile.email}
            onChange={signupUser}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
              text-[14px]
            "
          />
        </div>

        {/* Password */}
        <div className="mt-[23px] relative">
          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] font-medium">
            <span className="text-[#6C25FF]">Password</span>
            <span className="text-red-500">*</span>
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={userProfile.password}
            onChange={signupUser}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
              text-[14px]
            "
          />
        </div>

        {/* Company */}
        <div className="mt-[23px] relative">
          <label className="absolute -top-[10px] left-[12px] bg-[#F7F8F9] px-1 text-[13px] font-medium">
            <span className="text-[#6C25FF]">Company name</span>
          </label>

          <input
            type="text"
            name="companyName"
            placeholder="Enter company name"
            value={userProfile.companyName}
            onChange={signupUser}
            className="
              w-[335px]
              h-[40px]
              border
              border-[#CBCBCB]
              rounded-[6px]
              px-4
              outline-none
              bg-white
              text-[14px]
            "
          />
        </div>

        {/* Agency */}
        <div className="mt-[28px]">
          <p className="text-[14px] text-[#1D2226] font-medium">
            Are you an Agency?
            <span className="text-red-500">*</span>
          </p>

          <div className="flex items-center gap-5 mt-3">

            {/* Yes */}
            <label className="flex items-center gap-2 text-[14px] text-[#1D2226]">
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={userProfile.agency === "Yes"}
                onChange={signupUser}
                className="accent-[#6C25FF] w-[18px] h-[18px]"
              />
              Yes
            </label>

            {/* No */}
            <label className="flex items-center gap-2 text-[14px] text-[#1D2226]">
              <input
                type="radio"
                name="agency"
                value="No"
                checked={userProfile.agency === "No"}
                onChange={signupUser}
                className="accent-[#6C25FF] w-[18px] h-[18px]"
              />
              No
            </label>

          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleSignup}
          className="
            absolute
            top-[620px]
            left-0
            w-[335px]
            h-[46px]
            bg-[#6C25FF]
            rounded-[6px]
            text-white
            text-[16px]
            font-medium
          "
        >
          Create Account
        </button>

      </div>
    </div>
  );
};

export default Signup;