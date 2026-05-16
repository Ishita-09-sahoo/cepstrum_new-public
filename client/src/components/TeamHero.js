import React from "react";
import { TeamBgImg } from "../images/images";

const TeamHero = () => {
  return (
    <section className="relative min-h-[100vh] overflow-hidden">
      
      {/* Background Image */}
      <img
        src={TeamBgImg}
        alt="Team"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b3b]/70 to-black/70" />

      {/* Content */}
      <div className="relative z-10 min-h-[100vh] flex flex-col justify-center items-center text-center text-white px-6">
        <h1 className="text-5xl font-bold text-[#ffff00]">OUR TEAM</h1>
        <p className="mt-4 max-w-xl text-[#ffffff] text-lg">
          We are a bunch of students at IIT Guwahati's EEE Department, oversee
          student welfare and bridge the gap between students, professors, and
          alumni. From fresher's orientation to farewell, we're the backbone of
          student activities for the department's development.
        </p>
      </div>
    </section>
  );
};

export default TeamHero;
