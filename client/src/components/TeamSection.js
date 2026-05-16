import React from 'react'
import TeamCard from './TeamCard'
import { ProfileImg } from "../images/images";

function TeamSection({section}) {
    const DummyMember = {
        name: "ABCD",
        role: "Branch Representative, ECE",
        email: "1234@iitg.ac.in",
        phone: "+91 XXXXX XXXXX",
        instagram: "Instagram profile link",
        linkedin: "Linkedin profile link",
        image: ProfileImg
    }

    const members = [1, 2, 3, 4, 5, 6];

  return (
    <div>
        {/* Header */}
        <div className="w-full flex justify-center items-center p-6">
          <h2 className='text-4xl font-bold text-[#0b0b3b]'>
            {section} 
          </h2>
        </div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-8">
          {members.map((number) => (
            <TeamCard member={DummyMember}/>
          ))}
        </div>
    </div>
  )
}

export default TeamSection