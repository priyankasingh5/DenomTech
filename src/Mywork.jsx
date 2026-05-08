import React from "react";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";
import img5 from "./assets/img5.jpg";
import img6 from "./assets/img6.jpg";
import img7 from "./assets/ima7.jpg";
import img8 from "./assets/img8.jpg";


const ProductsData = [
  {
    id: 1,
    img: img1,
    title: "Coming Soon...",
    
  },
  {
    id: 2,
    img: img2,
    title: "Coming Soon...",
    
  },
  {
    id: 3,
    img: img3,
    title: "Coming Soon...",
   
  },
  {
    id: 4,
    img: img4,
    title: "Coming Soon...",
   
  },
  {
    id: 5,
    img: img5,
    title: "Coming Soon...",
   
  },

  {
    id: 6,
    img: img6,
    title: "Coming Soon...",
   
  },

  {
    id: 7,
    img: img7,
    title: "Coming Soon...",
   
  },

  {
    id: 8,
    img: img8,
    title: "Coming Soon...",
   
  },

  {
    id: 9,
    img: img4,
    title: "Coming Soon...",
   
  },

];


export default function Mywork() {
  return (
    <section className="px-6 md:px-12 lg:px-20 py-16">
      {/* ---- my work heading ------  */}
      <h2
        className="text-4xl md:text-6xl lg:text-7xl text-[#FFFFFF] font-syne font-bold mb-2 md:text-left"
        style={{ textShadow: "-300px 0px 100px white" }}
      >
        Our works
      </h2>
      <p className="text-base md:text-lg text-[#929292] font-medium font-rubik py-3 md:text-left">
        Showcase About Works
      </p>
      <hr className="opacity-50 mt-10 md:mt-28" />

      {/* project view*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-14">
        {ProductsData.map((data) => (
          <div
            key={data.id}
            className="group cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl rounded-2xl"
          >
            {/* Image */}
            <div className="overflow-hidden rounded-2xl">
              <img
                src={data.img}
                alt={data.title}
                className="rounded-2xl h-[300px] w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Text */}
            <div className="text-center mt-4">
              <p className="font-inter text-[#929292]">PROJECT</p>
              <h3 className="mt-2 font-bold font-inter text-[#FFFFFF]">
                {data.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* LOAD MORE BTN with glow */}
      <div className="flex justify-center mt-10">
        <button className="w-44 sm:w-56 h-12 sm:h-14 border text-[#FF9142] font-inter font-bold px-4 rounded-3xl border-orange-400/30 tracking-wide transition duration-300 hover:bg-[#00AEEF] hover:text-[#FFFFFF] hover:shadow-[0_0_20px_5px_rgba(255,145,66,0.6)]">
          LOAD MORE WORKS
        </button>
      </div>
    </section>
  );
}
