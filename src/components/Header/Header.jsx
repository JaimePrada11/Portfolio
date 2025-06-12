import React from 'react';
import human1 from '../../assets/Humanp1.jpg';
import human2 from '../../assets/Humanp2.jpg';

const Hero = () => {
  return (
    <section className="bg-black h-screen w-full flex text-white overflow-hidden">
      
      <div className="w-1/2 h-full relative flex flex-col justify-between items-center py-8">
        <img
          src={human1}
          alt="Human 1"
          className="w-[70%] z-30 object-contain -translate-x-[150px] -translate-y-[100px]"
        />

        <div className="absolute z-1 top-1/2 left-1/2 transform  text-center">
          <h1 className="text-5xl font-bold">
            <span className="bg-white text-black px-3">PORT</span>
            <span className="text-gray-400 ml-1">FOLIO</span>
          </h1>
          <p className="text-base mt-2 tracking-widest text-right">JAIME PRADA</p>
        </div>

        <img
          src={human2}
          alt="Human 2"
          className="w-[85%] object-contain translate-x-[-50px]"
        />
      </div>

      <div className="w-1/2 h-full">
        <img
          src='https://i.pinimg.com/736x/42/88/ea/4288ea6e1edaf5390a7944e7016000ee.jpg'
          alt="Anatomía"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;
