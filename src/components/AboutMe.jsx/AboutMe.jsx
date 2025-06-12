import React from 'react';
import { aboutme } from '../../local/Info';

const AboutMe = () => {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-16 flex flex-col lg:flex-row items-start justify-center gap-8 relative">

      {/* Contenedor visual izquierdo */}
      <div className="w-full lg:w-1/2 relative min-h-[500px] flex items-start justify-center">

        {/* Imagen principal: cabeza en espiral */}
        <img
          src='https://i.pinimg.com/736x/72/1b/08/721b0818a7810fee9c3762453234d888.jpg'
          alt="Profile Spiral"
          className="w-[400px] z-10"
        />

        {/* Imagen azul: abajo izquierda */}
        <img
          src='https://i.pinimg.com/736x/54/20/f7/5420f7f07f63d6dbd7c1e44d576942fa.jpg'
          alt="Grid Lights"
          className="absolute left-[70%] top-[80%] w-[120px] md:w-[200px] z-20"
        />

        {/* Imagen polilla: abajo derecha */}
        <img
          src='https://i.pinimg.com/736x/c5/76/02/c57602073830db77632eb977a3e7b951.jpg'
          alt="Moth"
          className="absolute right-[-100%] bottom-[-10%] w-[220px] md:w-[400px] z-0"
        />
      </div>

      {/* Texto lado derecho */}
      <div className="w-full lg:w-1/2 text-left max-w-xl pt-2 lg:pt-8">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          <span className="bg-white text-black px-3 py-1 inline-block">ABOUT ME</span>
        </h2>
        <p className="text-base md:text-lg leading-relaxed">
          {aboutme}
        </p>
      </div>

    </section>
  );
};

export default AboutMe;
