import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-12 md:py-16 max-w-7xl mx-auto">
      {/* ---- Heading ---- */}
      <h2
        className="text-4xl sm:text-5xl md:text-7xl text-[#FFFFFF] font-syne font-bold mb-2"
        style={{ textShadow: "-300px 0px 100px white" }}
      >
        About Us...
      </h2>
      <p className="text-base sm:text-lg text-[#949494] font-medium font-rubik mb-10">
        Little Brief About Ourself
      </p>

      <hr className="opacity-50 mt-12 md:mt-28" />

      {/* ---- Main Grid ---- */}
      <div className="grid md:grid-cols-12 gap-10 md:gap-12 py-12 md:py-20">
        {/* ---- Left Section ---- */}
        <div className="md:col-span-6">
          <h3 className="text-4xl sm:text-5xl md:text-7xl text-[#FFFFFF] font-bold font-syne leading-tight tracking-tight">
            At <span className="text-[#2F2F2F]">Denom</span> <br />
            <span className="text-[#00AEEF]">Tech</span>, we <br />turn ideas <br /> into <br />
            powerful <br /> digital <br />solutions.
          </h3>

          <div className="py-12 space-y-8 text-[#949494]">
            <div>
              <h4 className="text-2xl sm:text-3xl md:text-5xl font-syne font-bold text-[#FFFFFF]">
                Our Mission.
              </h4>
              <p className="text-base sm:text-lg md:text-xl font-opensans font-semibold leading-relaxed">
                Our mission is to simplify technology for startups and enterprises,
                making it accessible, affordable, and impactful.
              </p>
            </div>

            <div>
              <h4 className="text-2xl sm:text-3xl md:text-5xl font-syne font-bold text-[#FFFFFF]">
                Our Vision.
              </h4>
              <p className="text-base sm:text-lg md:text-xl font-opensans font-semibold leading-relaxed">
                To become a global technology partner known for innovation,
                creativity, and trust.
              </p>
            </div>

            <div>
              <h4 className="text-2xl sm:text-3xl md:text-5xl font-syne font-bold text-[#FFFFFF]">
                Why Choose Us?
              </h4>
              <p className="text-base sm:text-lg md:text-xl font-opensans font-semibold leading-relaxed">
                We combine creativity with technology to deliver solutions that
                don’t just work — they inspire.
              </p>
            </div>
          </div>
        </div>

        {/* ---- Right Section ---- */}
        <div className="md:col-span-6 flex flex-col items-center md:items-start">
          <p className="text-base sm:text-lg md:text-xl py-6 md:px-8 text-[#949494] font-opensans font-semibold leading-relaxed">
            DenomTech is a modern IT solutions company focused on creating
            innovative, scalable, and user-friendly digital experiences. We
            specialize in web development, app development, UI/UX design, and
            cloud solutions — helping businesses grow in the digital world.
          </p>

          {/* ---- Empty Team Section (Images removed) ---- */}
          <section className="w-full py-6 border border-gray-400 rounded-[25px]">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4 text-center text-gray-400">
              <p className="col-span-3">Team information coming soon...</p>
            </div>
          </section>
        </div>
      </div>

      {/* ---- Social Links ---- */}
      <div className="mt-8 md:-mt-10">
        <h4 className="text-2xl sm:text-3xl md:text-5xl font-syne font-bold text-[#FFFFFF]">
          Follow me on:
        </h4>
        <div className="flex flex-wrap gap-6 mt-4 text-[#949494]">
          <Link to="">YOUTUBE</Link>
          <Link to="">TWITTER</Link>
          <Link to="">FACEBOOK</Link>
          <Link to="https://www.instagram.com/denomtech/">INSTAGRAM</Link>
        </div>
      </div>
    </section>
  );
}