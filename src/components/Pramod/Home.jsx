import React from 'react'
import logo from "./images/logo.png"
import img1 from "./images/first.jpg"
import img2 from "./images/Second.jpg"
import img3 from "./images/Third.jpg"
import img4 from "./images/Fourth.jpg"
import { ReactTyped } from 'react-typed';

export default function Home() {
    return (
        <section className='lg:px-20 md:px-16 sm:px-8 px-6 lg:py-20 md:py-24 sm:py-12 py-6 bg-[#0F0F0F] text-white '>

            {/* Heading Section */}
            <div className='flex item-center justify-center text-center' style={{ textShadow: "250px 0px 200px white" }}>
                <div >
                    <h1 className='text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-syne font-bold'>
                        <ReactTyped
                            className="pl-3"
                            strings={[ 'Innovating <br /> Technology for the <br /> Future']}
                            typeSpeed={50}
                             backSpeed={30}
                            loop={false}

                        />

                    </h1>
                    <p className='mt-4 font-poppins font-semibold text-[#949494]'>
                        We provide modern solution in software,design & digital transformation
                    </p>
                    <button className=' rounded-3xl bg-orange-500 mt-6 sm:mt-8 px-6 py-3 sm:px-8 sm:py-4 w-full sm:w-64 md:w-80 text-white font-medium hover:bg-orange-600 transition '>
                        EXPLORE WORKS
                    </button>
                </div>

            </div>

            {/* ========================Second portion================================ */}

            <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 md:px-20 py-16 md:py-28'>
                {/* ----------------Column 1------------------ */}
                <div>
                    <h1 className='text-2xl md:text-4xl sm:text-3xl lg:text-6xl items-center gap-10 mt-16 md:mt-24 font-syne font-bold ' style={{ textShadow: "-300px 0px 200px white" }}>
                        Closer look at DenomTech
                    </h1>
                    <p className='text-1xl mt-7 p1 font-poppins font-semibold text-[#949494]'>
                        DenomTech is dedicated to delivering high-quality technology services that empower businesses to grow. From product design to development, we help companies achieve digital transformation.
                    </p>
                    <button className='rounded-3xl bg-orange-500 mt-6 sm:mt-8 px-6 py-3 sm:px-8 sm:py-4 w-full sm:w-64 md:w-80 text-white font-medium hover:bg-orange-600 transition  '>
                        Discover More About Me
                    </button>
                </div>
                {/* -----------------Column 2-------------------- */}
                <div className="flex justify-center md:justify-end">
                    <img src={logo} alt="DenomTech Logo" className="w-48 sm:w-64 md:w-80 lg:w-[400px] object-contain" />
                </div>
            </div>

            {/* ===============================Section 3==================== */}
            <div className='text-center  mt-4 md:mt-28 sm:mt-' style={{ textShadow: "100px 0px 100px white" }}>
                <h1 className='text-2xl sm:text-4xl md:text-5xl lg:text-6xl  font-syne font-bold' >
                    Our Projects Highlight
                </h1>

                <button className='rounded-3xl bg-orange-500 mt-6 sm:mt-8 px-6 py-3 sm:px-8 sm:py-4 w-full sm:w-64 md:w-80 text-white font-medium hover:bg-orange-600 transition h-[65px]'>
                    Explore More
                </button>
            </div>

            {/* ==============Section 4=============================== */}

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-20'>

                {/* ------column 1---------------- */}

                <div>

                    <div>
                        <img src={img1} alt="" className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl" />
                    </div>
                    <div>
                        <h1 className='text-2xl font-syne font-bold mt-3'>Brand Journey Improvements</h1>
                        <p className='mt-2 font-poppins font-semibold'>Coming Soon...</p>

                    </div>
                </div>


                {/* ------column 2---------------- */}
                <div>

                    <div>
                        <img src={img2} alt="" className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl" />
                    </div>
                    <div>
                        <h1 className='text-2xl font-syne font-bold mt-3'>NFT Glimps</h1>
                        <p className='mt-2 font-poppins font-semibold'>Coming Soon...</p>

                    </div>

                </div>

                {/* ==========================Row 2============================ */}
                <div>

                    <div>
                        <img src={img3} alt="" className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl" />
                    </div>
                    <div>
                        <h1 className='text-2xl font-syne font-bold mt-3'>Brand Suggestions</h1>
                        <p className='mt-2 font-poppins font-semibold'>Coming Soon...</p>

                    </div>
                </div>


                {/* ------column 2---------------- */}
                <div>

                    <div>
                        <img src={img4} alt="" className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl" />
                    </div>
                    <div>
                        <h1 className='text-2xl font-syne font-bold mt-3'>NFT Glimps</h1>
                        <p className='mt-2 font-poppins font-semibold'>Coming Soon...</p>

                    </div>

                </div>
            </div>
            {/* ===========================Section 4=================== */}

            <div className='grid grid-cols-12'>

                <div className='col-span-9 mt-48'>

                    <h1 className=' text-3xl sm:text-5xl md:text-6xl lg:text-7xl' style={{ textShadow: "-300px 0px 100px white" }}>
                        Vision..
                    </h1>
                    <p className='mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-300 font-poppins font-semibold' >
                        At DenomTech, our vision is to empower businesses and individuals through innovative technology solutions that shape a smarter future. We are committed to delivering high-quality software, cloud, and AI-driven services that drive growth, efficiency, and digital transformation. Guided by creativity, reliability, and customer-centric values, our mission is to simplify technology and make it accessible, impactful, and scalable for everyone.

                    </p>

                </div>
                {/* ===========Quation Mark Section================== */}
                <div className='col-span-3 mt-20 t'>
                    <img src={logo} alt="" />
                </div>

            </div>



        </section>
    )
}