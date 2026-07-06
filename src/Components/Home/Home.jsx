import React, { useEffect, useRef,useState } from "react";
import Navbar from "./../Navbar/Navbar";
import TitleCards from "./../TitileCards/TitleCards";
import imagicon1 from "./../../assets/hero_banner.jpg";
import imagicon2 from "./../../assets/hero_title.png";
import imagicon3 from "./../../assets/play_icon.png";
import imagicon4 from "./../../assets/info_icon.png";
import Footer from "./../Footer/Footer";


export default function Home() {

  
  return (
    <div className="text-white w-full flex flex-col ">
      <Navbar />
      <div className="relative min-h-screen">
        <img
          src={imagicon1}
          alt="hero banner"
          className="w-full h-screen object-cover [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)] mask-[linear-gradient(to_right,transparent,black_75%)]"
        />
        <div className=" absolute bottom-0 left-0 top-25 lg:top-50 w-full pl-[6%] pb-20 bg-linear-to-t from-black to-transparent">
          <img src={imagicon2} alt="" className="w-[90%] max-w-105 mb-7.5" />
          <p className="max-w-175 text-[17px] mb-5 ">
            Discovering his ties to a secret ancient order, a young man living
            in modern Istanbul embarks on a quest to save the city from an
            immortal enemy.
          </p>
          <div className="flex gap-10 mb-12.5 ">
            <button className="btn flex justify-center items-center px-5 py-2 gap-3 text-[15px] bg-white rounded-sm border-0 cursor-pointer text-black">
              <img src={imagicon3} alt="" className="w-6.25" />
              Play
            </button>
            <button className="btn flex justify-center items-center px-5 py-2 gap-3 text-[15px] bg-[#5F5A57] rounded-sm border-0 cursor-pointer">
              <img src={imagicon4} alt="" className="w-6.25" />
              More Info
            </button>
          </div>
          <div className=" lg:mb-12 ">
            <TitleCards title={"Blockbuster Movies"}  />
          </div>       
        </div>
      </div>         
      <div className="pl-11 mt-5 lg:pl-20 lg:mt-10">
            <TitleCards title={"Blockbuster Movies"} category={'top_rated'} />
            <TitleCards title={"Only on Netflix"} category={'popular'} />
            <TitleCards title={"Upcoming"} category={'upcoming'} />
            <TitleCards title={"Top Pics for You"} category={'top_rated'} />
          </div>
          <div className="footer w-full ">
        <Footer />
      </div>
    </div>
  );
}
