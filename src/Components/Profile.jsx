import React from "react";
import { Camera } from "lucide-react";

import { userContext } from "../App.jsx";

const Profile = () => {
  const { user } = React.useContext(userContext);

  return (
    <div className="w-[375px] h-[812px] bg-[#F7F8F9] border border-gray-300">

      
      <div className="w-full h-[68px] bg-white flex items-center px-5">
        <h1 className="text-[22px] font-medium text-[#1D2226]">
          Account Settings
        </h1>
      </div>

     
      <div className="px-5 py-7 bg-[#F7F8F9] border-b border-dashed border-[#CBCBCB]">

        <div className="flex items-start gap-5">

          {/* Profile Image */}
          <div className="relative">

            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="profile"
              className="w-[76px] h-[76px] rounded-full object-cover"
            />

            {/* Camera Icon */}
            <div
              className="
                absolute
                bottom-0
                right-0
                w-[22px]
                h-[22px]
                rounded-full
                bg-[#6C25FF]
                flex
                items-center
                justify-center
              "
            >
              <Camera size={12} color="white" />
            </div>

          </div>

          {/* User Details */}
          <div>
            <h2 className="text-[18px] font-semibold text-[#1D2226]">
              {user.fullName}
            </h2>

            <p className="text-[15px] text-[#1D2226] mt-1">
             {user.email}
            </p>
          </div>

        </div>

        {/* Description */}
        <p
          className="
            mt-7
            text-[15px]
            leading-[28px]
            text-[#1D2226]
            font-medium
          "
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

      </div>

      {/* Bottom Dashed Border */}
      <div className="border-b border-dashed border-[#CBCBCB] mt-[420px]"></div>

    </div>
  );
};

export default Profile;