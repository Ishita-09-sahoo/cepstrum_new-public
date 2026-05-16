import React from "react";
import TeamFrontpage from "../components/TeamHero";
import TeamSection from "../components/TeamSection";

function Team() {
  const TeamSections = [
    "Executives",
    "4th Year Representative",
    "3rd Year Representative",
    "2nd Year Representative",
    "Inphase Team",
    "Events Team",
    "Webops Team",
  ];

  return (
    <div>
      <TeamFrontpage />

      <div>
        {TeamSections.map((section, idx) => (
          <TeamSection key={idx} section={section} />
        ))}
      </div>
    </div>
  );
}

export default Team;
