import { useEffect } from "react";
import initAnimation from "../animations/animations";
import "../styles/animations.css";

export default function Home() {
  useEffect(() => {
    initAnimation();
  }, []);

  return (
    <div className="hero-area min-h-screen bg-black flex flex-col items-center justify-center text-white px-6 relative">

      {/* Top paragraph */}
      <p className="anime-text max-w-3xl text-center text-sm md:text-base text-gray-300 mb-10 leading-relaxed">
        We are a group of students from the EEE Department at IIT Guwahati,
        dedicated to students' welfare and committed to bridging the gap between
        students, professors, and alumni.
      </p>

      {/* Animated title */}
      <h1 className="anime-header text-6xl md:text-7xl font-bold mb-10">
        CEP⚡TRUM
      </h1>

      {/* Bottom paragraph */}
      <p className="anime-text max-w-3xl text-center text-sm md:text-base text-gray-300 mb-10 leading-relaxed">
        From fresher’s orientation to farewell, we stand as the backbone of
        student activities, driving the growth and development of our
        department.
      </p>

      {/* Footer */}
      <p className="absolute bottom-6 text-xs text-gray-500">
        © 2025 Cepstrum · IIT Guwahati
      </p>

    </div>
  );
}
