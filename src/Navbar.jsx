
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { HiX } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import logo from "./assets/DenomTech logo2.png"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("HOME");

  const tabs = [
    { label: "HOME", path: "/" },
    { label: "ABOUT ME", path: "/About" },
    { label: "OUR WORKS", path: "/Mywork" },
    { label: "SERVICES", path: "/services" },
  ];

  const TabItem = ({ tab }) => (
    <NavLink
      to={tab.path}
      onClick={() => {
        setActiveTab(tab.label);
        setIsOpen(false);
      }}
      className={({ isActive }) =>
        `cursor-pointer text-center relative pb-2 group ${
          isActive || activeTab === tab.label
            ? "text-orange-500 font-semibold"
            : "text-gray-400"
        } hover:text-orange-500 transition-colors duration-200`
      }
    >
      {tab.label}
      <span
        className={`
          absolute left-0 bottom-0 w-full h-0.5
          bg-white group-hover:bg-orange-500
          scale-x-0 group-hover:scale-x-100
          transition-transform origin-left duration-300
        `}
      ></span>
    </NavLink>
  );

  return (
    <nav className="bg-[#030304] text-white px-6 py-4 shadow-md z-50 relative">
      <div className="flex justify-between items-center px-6 sm:px-10 md:px-20 py-3 relative">
        {/* Logo */}
        <div>
          <img src={logo} alt="Logo" className="w-28 sm:w-32" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {tabs.map((tab) => (
            <TabItem key={tab.label} tab={tab} />
          ))}
          <NavLink
           to="/Contact"
           className={({ isActive }) =>
             isActive
               ? "w-32 h-11 border font-rubik font-bold rounded-3xl bg-white text-black transition flex items-center justify-center"
              : "flex items-center justify-center w-32 h-11 border text-[#FFFFFF]/80 font-rubik font-bold bg-[#030304] rounded-3xl hover:bg-[#131313] transition"
          }
        >
          CONTACT
        </NavLink>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden text-3xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX /> : <GiHamburgerMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center mt-4 space-y-6 bg-[#030304] border-t border-gray-700 py-6">
          {tabs.map((tab) => (
            <TabItem key={tab.label} tab={tab} />
          ))}
          <NavLink to="/Contact" onClick={() => setIsOpen(false)}>
            <button className="w-32 h-11 border text-[#FFFFFF]/80 font-rubik font-bold bg-[#030304] rounded-3xl hover:bg-[#131313] transition">
              CONTACT
            </button>
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
