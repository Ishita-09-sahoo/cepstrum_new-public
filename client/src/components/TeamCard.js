import { Instagram, Linkedin } from "lucide-react";

const TeamCard = ({ member }) => {
  return (
    <div className="relative bg-[#eef3f6] rounded-3xl p-6 w-[300px] shadow-lg hover:shadow-xl transition">
      
      {/* Image */}
      <div className="flex justify-center">
        <img
          src={member.image}
          alt={member.name}
          className="w-44 h-44 object-cover rounded-2xl"
        />
      </div>

      {/* Role pill */}
      <div className="flex justify-center -mt-5">
        <span className="bg-[#0b0b3b] text-white px-4 py-1 rounded-full text-sm font-semibold">
          {member.role}
        </span>
      </div>

      {/* Info */}
      <div className="text-center mt-3 space-y-1">
        <h3 className="text-lg font-bold">{member.name}</h3>
        <p className="text-sm text-gray-600">{member.email}</p>
        <p className="text-sm text-gray-600">{member.phone}</p>
      </div>

      {/* Socials */}
      <div className="flex justify-center gap-4 mt-2">
        <a href={member.instagram}>
          <Instagram className="w-5 h-5 text-gray-700 hover:text-black" />
        </a>
        <a href={member.linkedin}>
          <Linkedin className="w-5 h-5 text-gray-700 hover:text-black" />
        </a>
      </div>
    </div>
  );
};

export default TeamCard;
