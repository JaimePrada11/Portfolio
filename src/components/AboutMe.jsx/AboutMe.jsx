import React from 'react';
import me from '../../assets/me.jpg';
import bg from '../../assets/bg.avif';
import { aboutme, socials } from '../../local/Info';

const AboutMe = () => {
  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row items-center justify-center text-white px-6 py-16"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
      }}
    >
      <div className="w-full lg:w-2/5 flex justify-center lg:justify-end px-4 mb-12 lg:mb-0">
        <div className="relative w-[300px] h-[400px] overflow-hidden shadow-2xl">
          <img
            src={me}
            alt="Profile"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700 ease-in-out"
          />
        </div>
      </div>

      <div className="w-full lg:w-3/5 lg:pl-12 max-w-2xl text-center lg:text-left">
        <h1 className="text-white bg-black uppercase inline-block px-4 py-2 mb-6 text-2xl lg:text-3xl font-semibold tracking-widest shadow-md">
          About Me
        </h1>

        <p className="text-white text-base sm:text-lg lg:text-xl leading-relaxed mb-10">
          {aboutme}
        </p>

        <div className="flex justify-center lg:justify-end space-x-6">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300"
            >
              <social.iconUrl className="w-10 h-10 text-white" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
