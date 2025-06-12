import React from "react";
import { FaPlay } from "react-icons/fa";

const ProjectCard = ({ number, name, image, description, technologies, github }) => {
  return (
    <div className="relative w-80 min-w-[320px] bg-[#ece8e3] rounded-md overflow-hidden shadow-md border border-gray-300">
      {/* Imagen */}
      <div className="w-full h-96 overflow-hidden">
        <img
          src={image}
          alt={`${name} project`}
          className="w-full h-full object-contain bg-black"
        />
      </div>

      {/* Parte inferior */}
      <div className="flex justify-between items-end px-4 pt-4 pb-6 relative">
        {/* Tecnologías */}
        <div className="flex gap-2">
          {technologies.map((TechIcon, index) => (
            <TechIcon key={index} className="h-6 w-6 text-black" />
          ))}
        </div>

        <div className="bg-black text-white font-mono text-sm tracking-widest px-4 py-1">
          {name}
        </div>

        
      </div>
    </div>
  );
};

export default ProjectCard;
