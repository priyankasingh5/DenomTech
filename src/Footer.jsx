import profile from "./assets/DenomTech logo2.png";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin, CiYoutube } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="border-t bg-A131313 border-gray-800 py-12 px-6 sm:px-10">
      <section className="grid md:grid-cols-12 gap-12 text-FFFFFF  md:px-20">
        {/* left section */}
        <div className="md:col-span-5 flex flex-col items-center md:items-start  md:text-left">
          <div>
            <img src={profile} alt="Logo" className="w-24 sm:w-32" />
          </div>
          <p className="text-sm sm:text-base font-rubik mt-4 ">
            DenomTech is a digital solutions <br />
            company delivering modern, scalable, <br />
            and impactful technology services.
          </p>

          <p className="mt-10 sm:mt-14 text-lg sm:text-xl font-roboto font-medium">
            Social Links :
          </p>
          {/* social icons */}
          <div className="flex justify-center md:justify-start items-center space-x-6 sm:space-x-8 mt-6">
            <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <CiYoutube className="text-2xl sm:text-3xl hover:text-red-500 transition" />
            </Link>
            <Link to="https://www.linkedin.com/in/denom-tech/">
              <CiLinkedin className="text-2xl sm:text-3xl hover:text-blue-500 transition" />
            </Link>
            <Link to="https://www.instagram.com/denomtech/">
              <FaInstagram className="text-2xl sm:text-3xl hover:text-pink-500 transition" />
            </Link>
            <Link to="">
              <FaXTwitter className="text-2xl sm:text-3xl hover:text-sky-500 transition" />
            </Link>
          </div>
        </div>

        {/* vertical line (hide on mobile) */}
        <div className="hidden md:block w-px bg-gray-600 mx-8 col-span-1"></div>

        {/* right section */}
        <div className="md:col-span-6 flex flex-col items-center md:items-start  md:text-left">
          <p className="text-lg sm:text-xl font-roboto font-medium">
            Quick Links :
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 sm:gap-6 mt-4 text-[#949494] font-rubik font-light">
            <Link to="/">HOME</Link>
            <Link to="/About" target="_top">ABOUT US</Link>
            <Link to="/Mywork" target="_top">OUR WORKS</Link>
            <Link to="/services" target="_top">SERVICES</Link>
            <Link to="/Contact" target="_top">CONTACT</Link>
          </div>

          <div className="mt-10 sm:mt-20">
            <h3 className="text-lg sm:text-xl font-roboto font-medium">
              Contact Info :
            </h3>
            <div className="mt-6 sm:mt-10 space-y-2">
              <p className="text-white font-rubik font-medium">
                EMAIL :
                <Link
                  onClick={() => window.location.href = "mailto:info@denomtech.com"}
                  className="text-white underline hover:text-green-500 transition-colors pl-2"
                >
                    info@denomtech.com
                </Link>
              </p>
              <p className="text-[#FFFFFF] font-rubik font-medium">
                PHONE : +91 8791709013
              </p>
              <p className="text-[#FFFFFF] font-rubik font-medium">
                LOCATION : Noida Sector 63
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="opacity-50 mt-8" />

      {/* copyright bottom */}
      <nav className="flex flex-col md:flex-row justify-between items-center py-6 gap-4 md:gap-0">
        <div>
          <p className="text-xs text-[#949494] font-roboto font-light text-center md:text-left">
            © 2025 DenomTech. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-10">
          <Link to="#" className="text-xs text-[#949494] font-roboto font-light">
            Privacy Policy
          </Link>
          <Link to="#" className="text-xs text-[#949494] font-roboto font-light">
            Terms of Service
          </Link>
          <Link to="#" className="text-xs text-[#949494] font-roboto font-light">
            Cookies Setting
          </Link>
        </div>
      </nav>
    </footer>
  );
}
